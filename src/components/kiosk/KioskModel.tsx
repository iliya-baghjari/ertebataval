"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { useGLTF, useTexture } from "@react-three/drei";
import {
  Box3,
  BoxGeometry,
  CanvasTexture,
  Color,
  Float32BufferAttribute,
  FrontSide,
  Matrix4,
  Mesh as ThreeMesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  SRGBColorSpace,
  Vector3,
  type Group,
  type Mesh,
  type Object3D,
  type Texture,
} from "three";

const MODEL_URL = "/models/kiosk.glb?v=multicolor-1";
const SCREEN_TEXTURE_URL = "/products/kiosk-screen-ui.webp?v=hamrah-ui-13";
const TARGET_HEIGHT = 2.45;
/** Image content is 20% smaller → thin black border on the monitor. */
const IMAGE_SCALE = 0.8;
const BACKPLATE_THICKNESS = 30;

type PartStyle = {
  color: string;
  metalness: number;
  roughness: number;
};

const STYLES: Record<string, PartStyle> = {
  frame: { color: "#1a1f2a", metalness: 0.45, roughness: 0.38 },
  panel: { color: "#3a4558", metalness: 0.3, roughness: 0.48 },
  screen: { color: "#050505", metalness: 0.05, roughness: 0.08 },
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

/**
 * Planar UVs on the real screen mesh + 90° counterclockwise.
 * Keeps the image aligned to the monitor (no separate plane).
 */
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
    // 90° CCW: (u,v) → (1-v, u)
    uvs[i * 2] = 1 - vf;
    uvs[i * 2 + 1] = uf;
  }

  geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geometry.attributes.uv!.needsUpdate = true;
}

/** Bake the UI at 80% size onto a black canvas → thin black monitor bezel. */
function bakeInsetTexture(source: Texture): CanvasTexture {
  const image = source.image as
    | HTMLImageElement
    | ImageBitmap
    | HTMLCanvasElement
    | OffscreenCanvas;
  const w = Math.max(1, Number(image.width) || 1024);
  const h = Math.max(1, Number(image.height) || 1024);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#050505";
  ctx.fillRect(0, 0, w, h);
  const dw = w * IMAGE_SCALE;
  const dh = h * IMAGE_SCALE;
  ctx.drawImage(
    image as CanvasImageSource,
    (w - dw) / 2,
    (h - dh) / 2,
    dw,
    dh
  );

  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 8;
  tex.flipY = source.flipY;
  tex.needsUpdate = true;
  return tex;
}

/** Glossy glass material mapped onto the real screen mesh. */
function makeGlossyScreenMaterial(screenTexture: Texture) {
  return new MeshPhysicalMaterial({
    map: screenTexture,
    emissiveMap: screenTexture,
    emissive: new Color("#ffffff"),
    emissiveIntensity: 0.42,
    color: new Color("#ffffff"),
    roughness: 0.05,
    metalness: 0.06,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
    reflectivity: 1,
    envMapIntensity: 1.35,
    side: FrontSide,
  });
}

type ScreenBasis = {
  center: Vector3;
  axisW: Vector3;
  axisH: Vector3;
  normal: Vector3;
  width: number;
  height: number;
  thickness: number;
};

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

  const covMul = (v: Vector3, out: Vector3) => {
    out.set(
      xx * v.x + xy * v.y + xz * v.z,
      xy * v.x + yy * v.y + yz * v.z,
      xz * v.x + yz * v.y + zz * v.z
    );
    return out;
  };

  const powerAxis = (exclude?: Vector3) => {
    const v = new Vector3(0.4, 0.5, 0.3).normalize();
    const tmp = new Vector3();
    for (let i = 0; i < 32; i += 1) {
      covMul(v, tmp);
      if (exclude) tmp.addScaledVector(exclude, -tmp.dot(exclude));
      if (tmp.lengthSq() < 1e-12) break;
      v.copy(tmp).normalize();
    }
    return v;
  };

  const axisW = powerAxis();
  const axisH = powerAxis(axisW).normalize();
  axisH.addScaledVector(axisW, -axisH.dot(axisW)).normalize();
  const normal = new Vector3().crossVectors(axisW, axisH).normalize();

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

function addMonitorBackplate(screenMesh: Mesh) {
  const basis = measureScreenBasis(screenMesh);
  if (!basis) return;

  const geometry = new BoxGeometry(
    basis.width,
    basis.height,
    BACKPLATE_THICKNESS
  );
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
  plate.setRotationFromMatrix(
    new Matrix4().makeBasis(basis.axisW, basis.axisH, basis.normal)
  );

  const behind =
    basis.thickness * 0.5 + BACKPLATE_THICKNESS * 0.5 + basis.width * 0.0008;
  plate.position.copy(basis.center).addScaledVector(basis.normal, behind);
  screenMesh.add(plate);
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
      mesh.material = makeGlossyScreenMaterial(screenTexture);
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
  const rawScreenTexture = useTexture(SCREEN_TEXTURE_URL);
  const group = useRef<Group>(null);

  const screenTexture = useMemo(
    () => bakeInsetTexture(rawScreenTexture),
    [rawScreenTexture]
  );

  const model = useMemo(() => {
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

/* Intentionally no preload — the 3D section loads assets only when scrolled into view. */
