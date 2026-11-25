"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { useGLTF, useTexture } from "@react-three/drei";
import {
  Box3,
  BoxGeometry,
  Color,
  DoubleSide,
  Float32BufferAttribute,
  Matrix4,
  Mesh as ThreeMesh,
  MeshStandardMaterial,
  SRGBColorSpace,
  Vector3,
  type Group,
  type Mesh,
  type Object3D,
  type Texture,
} from "three";

const MODEL_URL = "/models/kiosk.glb?v=multicolor-1";
const SCREEN_TEXTURE_URL = "/products/kiosk-screen-ui.png?v=hamrah-ui-9";
const TARGET_HEIGHT = 2.45;

type PartStyle = {
  color: string;
  metalness: number;
  roughness: number;
};

const STYLES: Record<string, PartStyle> = {
  frame: { color: "#1a1f2a", metalness: 0.45, roughness: 0.38 },
  panel: { color: "#3a4558", metalness: 0.3, roughness: 0.48 },
  screen: { color: "#ffffff", metalness: 0.05, roughness: 0.28 },
  bezel: { color: "#ff4f00", metalness: 0.2, roughness: 0.4 },
  peripheral: { color: "#5eb8ef", metalness: 0.55, roughness: 0.32 },
  base: { color: "#11151c", metalness: 0.5, roughness: 0.45 },
  detail: { color: "#c5ceda", metalness: 0.65, roughness: 0.28 },
  body: { color: "#2c3442", metalness: 0.35, roughness: 0.42 },
};

const PERIPHERAL_VARIANTS = ["#5eb8ef", "#ff4f00", "#295cab", "#e8eef6", "#7a8699"];

function roleFromName(name: string): string {
  const match = name.match(
    /_(frame|panel|screen|bezel|peripheral|base|detail|body)(?:$|_|\.)/i
  );
  return match?.[1]?.toLowerCase() ?? "body";
}

/** Planar UVs + 90° counterclockwise after upright flip. */
function applyScreenUVs(mesh: Mesh) {
  const geometry = mesh.geometry;
  const position = geometry.getAttribute("position");
  if (!position) return;

  geometry.computeBoundingBox();
  const box = geometry.boundingBox;
  if (!box) return;

  const size = new Vector3();
  box.getSize(size);

  const axes: Array<"x" | "y" | "z"> = ["x", "y", "z"];
  axes.sort((a, b) => size[b] - size[a]);
  const uAxis = axes[0]!;
  const vAxis = axes[1]!;

  const readAxis = (index: number, axis: "x" | "y" | "z") => {
    if (axis === "x") return position.getX(index);
    if (axis === "y") return position.getY(index);
    return position.getZ(index);
  };

  const uvs = new Float32Array(position.count * 2);
  for (let i = 0; i < position.count; i += 1) {
    const u =
      (readAxis(i, uAxis) - box.min[uAxis]) / Math.max(size[uAxis], 0.0001);
    const v =
      (readAxis(i, vAxis) - box.min[vAxis]) / Math.max(size[vAxis], 0.0001);
    const uf = u;
    const vf = 1 - v;
    uvs[i * 2] = 1 - vf;
    uvs[i * 2 + 1] = uf;
  }

  geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geometry.attributes.uv!.needsUpdate = true;
}

function makeScreenMaterial(screenTexture: Texture) {
  return new MeshStandardMaterial({
    map: screenTexture,
    color: new Color("#ffffff"),
    metalness: 0.05,
    roughness: 0.28,
    emissiveMap: screenTexture,
    emissive: new Color("#ffffff"),
    emissiveIntensity: 0.55,
    envMapIntensity: 0.25,
    side: DoubleSide,
  });
}

type ScreenBasis = {
  center: Vector3;
  /** Long in-plane axis (width). */
  axisW: Vector3;
  /** Short in-plane axis (height). */
  axisH: Vector3;
  /** Outward normal (toward the front of the kiosk). */
  normal: Vector3;
  width: number;
  height: number;
  thickness: number;
};

/** Measure monitor plate size + tilt from the screen mesh vertices (PCA). */
function measureScreenBasis(mesh: Mesh): ScreenBasis | null {
  const position = mesh.geometry.getAttribute("position");
  if (!position || position.count < 3) return null;

  const center = new Vector3();
  for (let i = 0; i < position.count; i += 1) {
    center.x += position.getX(i);
    center.y += position.getY(i);
    center.z += position.getZ(i);
  }
  center.multiplyScalar(1 / position.count);

  // Covariance matrix (symmetric 3x3)
  let xx = 0,
    xy = 0,
    xz = 0,
    yy = 0,
    yz = 0,
    zz = 0;
  for (let i = 0; i < position.count; i += 1) {
    const dx = position.getX(i) - center.x;
    const dy = position.getY(i) - center.y;
    const dz = position.getZ(i) - center.z;
    xx += dx * dx;
    xy += dx * dy;
    xz += dx * dz;
    yy += dy * dy;
    yz += dy * dz;
    zz += dz * dz;
  }
  const inv = 1 / position.count;
  xx *= inv;
  xy *= inv;
  xz *= inv;
  yy *= inv;
  yz *= inv;
  zz *= inv;

  // Power iteration for dominant eigenvector, then second, then normal = cross.
  const covMul = (v: Vector3, out: Vector3) => {
    out.set(
      xx * v.x + xy * v.y + xz * v.z,
      xy * v.x + yy * v.y + yz * v.z,
      xz * v.x + yz * v.y + zz * v.z
    );
    return out;
  };

  const powerAxis = (exclude?: Vector3) => {
    const v = new Vector3(Math.random(), Math.random(), Math.random()).normalize();
    const tmp = new Vector3();
    for (let i = 0; i < 24; i += 1) {
      covMul(v, tmp);
      if (exclude) {
        tmp.addScaledVector(exclude, -tmp.dot(exclude));
      }
      if (tmp.lengthSq() < 1e-12) break;
      v.copy(tmp).normalize();
    }
    return v;
  };

  const axisW = powerAxis();
  const axisH = powerAxis(axisW).normalize();
  // Re-orthogonalize
  axisH.addScaledVector(axisW, -axisH.dot(axisW)).normalize();
  const normal = new Vector3().crossVectors(axisW, axisH).normalize();

  // Ensure normal points roughly toward +Z (camera / front of kiosk).
  if (normal.z < 0) {
    normal.negate();
    axisH.negate();
  }

  let minW = Infinity,
    maxW = -Infinity,
    minH = Infinity,
    maxH = -Infinity,
    minN = Infinity,
    maxN = -Infinity;
  const delta = new Vector3();
  for (let i = 0; i < position.count; i += 1) {
    delta.set(position.getX(i), position.getY(i), position.getZ(i)).sub(center);
    const w = delta.dot(axisW);
    const h = delta.dot(axisH);
    const n = delta.dot(normal);
    minW = Math.min(minW, w);
    maxW = Math.max(maxW, w);
    minH = Math.min(minH, h);
    maxH = Math.max(maxH, h);
    minN = Math.min(minN, n);
    maxN = Math.max(maxN, n);
  }

  return {
    center,
    axisW,
    axisH,
    normal,
    width: maxW - minW,
    height: maxH - minH,
    thickness: maxN - minN,
  };
}

/**
 * Thin black cube matching the monitor's measured width, height, and tilt,
 * placed just behind the screen surface.
 */
function addMonitorBackplate(screenMesh: Mesh) {
  const basis = measureScreenBasis(screenMesh);
  if (!basis) return;

  // Model units: screen surface ~3 thick; user asked for a solid 30-unit plate.
  const plateThickness = 30;
  const geometry = new BoxGeometry(basis.width, basis.height, plateThickness);
  const material = new MeshStandardMaterial({
    color: new Color("#050505"),
    metalness: 0.08,
    roughness: 0.96,
    envMapIntensity: 0.1,
  });
  const plate = new ThreeMesh(geometry, material);
  plate.name = `${screenMesh.name || "screen"}_backplate`;
  plate.castShadow = true;
  plate.receiveShadow = true;

  // Orient box local axes: X=width, Y=height, Z=normal
  const basisMatrix = new Matrix4().makeBasis(
    basis.axisW,
    basis.axisH,
    basis.normal
  );
  plate.setRotationFromMatrix(basisMatrix);

  // Place on the opposite side of the image (behind the monitor).
  const behind =
    basis.thickness * 0.5 + plateThickness * 0.5 + basis.width * 0.0008;
  plate.position.copy(basis.center).addScaledVector(basis.normal, behind);

  screenMesh.add(plate);

  if (typeof console !== "undefined") {
    const tiltDeg =
      (Math.acos(Math.min(1, Math.max(-1, basis.normal.z))) * 180) / Math.PI;
    console.info("[kiosk-screen]", {
      width: Number(basis.width.toFixed(2)),
      height: Number(basis.height.toFixed(2)),
      screenThickness: Number(basis.thickness.toFixed(2)),
      plateThickness,
      tiltFromFrontDeg: Number(tiltDeg.toFixed(2)),
      normal: basis.normal.toArray().map((n) => Number(n.toFixed(4))),
    });
  }
}

function styleMeshes(root: Object3D, screenTexture: Texture) {
  let peripheralIndex = 0;

  root.traverse((obj) => {
    const mesh = obj as Mesh;
    if (!mesh.isMesh) return;
    if (mesh.name.endsWith("_backplate")) return;

    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.geometry?.computeVertexNormals();

    const role = roleFromName(mesh.name || mesh.parent?.name || "");
    const base = STYLES[role] ?? STYLES.body;

    if (role === "screen") {
      applyScreenUVs(mesh);
      mesh.material = makeScreenMaterial(screenTexture);
      addMonitorBackplate(mesh);
      return;
    }

    let color = base.color;
    if (role === "peripheral") {
      color = PERIPHERAL_VARIANTS[peripheralIndex % PERIPHERAL_VARIANTS.length]!;
      peripheralIndex += 1;
    }

    mesh.material = new MeshStandardMaterial({
      color: new Color(color),
      metalness: base.metalness,
      roughness: base.roughness,
      envMapIntensity: 1.2,
    });
  });
}

export function KioskModel() {
  const { scene } = useGLTF(MODEL_URL);
  const screenTexture = useTexture(SCREEN_TEXTURE_URL);
  const group = useRef<Group>(null);

  const model = useMemo(() => {
    screenTexture.colorSpace = SRGBColorSpace;
    screenTexture.anisotropy = 8;
    screenTexture.needsUpdate = true;

    const cloned = scene.clone(true);
    styleMeshes(cloned, screenTexture);
    return cloned;
  }, [scene, screenTexture]);

  useLayoutEffect(() => {
    const box = new Box3().setFromObject(model);
    const size = new Vector3();
    const center = new Vector3();
    box.getSize(size);
    box.getCenter(center);

    model.position.x -= center.x;
    model.position.y -= center.y;
    model.position.z -= center.z;

    const grounded = new Box3().setFromObject(model);
    model.position.y -= grounded.min.y;

    const height = Math.max(size.y, 0.001);
    const scale = TARGET_HEIGHT / height;

    if (group.current) {
      group.current.scale.setScalar(scale);
      group.current.position.set(0, -1.15, 0);
      group.current.rotation.set(0, Math.PI * 0.12, 0);
    }
  }, [model]);

  return (
    <group ref={group}>
      <primitive object={model} />
    </group>
  );
}

useGLTF.preload(MODEL_URL);
useTexture.preload(SCREEN_TEXTURE_URL);
