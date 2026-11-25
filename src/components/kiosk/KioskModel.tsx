"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { useGLTF, useTexture } from "@react-three/drei";
import {
  BackSide,
  Box3,
  Color,
  Float32BufferAttribute,
  FrontSide,
  MeshStandardMaterial,
  SRGBColorSpace,
  Vector3,
  type Group,
  type Mesh,
  type Object3D,
  type Texture,
} from "three";

/** Cache-bust so the re-exported multi-part GLB replaces the old single mesh. */
const MODEL_URL = "/models/kiosk.glb?v=multicolor-1";
const SCREEN_TEXTURE_URL = "/products/kiosk-screen-ui.png?v=hamrah-ui-2";
const TARGET_HEIGHT = 2.45;

type PartStyle = {
  color: string;
  metalness: number;
  roughness: number;
  emissive?: string;
  emissiveIntensity?: number;
};

const STYLES: Record<string, PartStyle> = {
  frame: {
    color: "#1a1f2a",
    metalness: 0.45,
    roughness: 0.38,
  },
  panel: {
    color: "#3a4558",
    metalness: 0.3,
    roughness: 0.48,
  },
  screen: {
    color: "#ffffff",
    metalness: 0.05,
    roughness: 0.22,
    emissive: "#295cab",
    emissiveIntensity: 0.22,
  },
  bezel: {
    color: "#ff4f00",
    metalness: 0.2,
    roughness: 0.4,
  },
  peripheral: {
    color: "#5eb8ef",
    metalness: 0.55,
    roughness: 0.32,
  },
  base: {
    color: "#11151c",
    metalness: 0.5,
    roughness: 0.45,
  },
  detail: {
    color: "#c5ceda",
    metalness: 0.65,
    roughness: 0.28,
  },
  body: {
    color: "#2c3442",
    metalness: 0.35,
    roughness: 0.42,
  },
};

const PERIPHERAL_VARIANTS = ["#5eb8ef", "#ff4f00", "#295cab", "#e8eef6", "#7a8699"];

function roleFromName(name: string): string {
  const match = name.match(
    /_(frame|panel|screen|bezel|peripheral|base|detail|body)(?:$|_|\.)/i
  );
  return match?.[1]?.toLowerCase() ?? "body";
}

/**
 * Project planar UVs onto the screen, then rotate 90° counterclockwise:
 * (u, v) → (1 - v, u)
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
    // Flip V first for upright mapping, then rotate 90° CCW.
    const uf = u;
    const vf = 1 - v;
    uvs[i * 2] = 1 - vf;
    uvs[i * 2 + 1] = uf;
  }

  geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geometry.attributes.uv!.needsUpdate = true;
}

function addBlackScreenBack(screenMesh: Mesh) {
  const back = screenMesh.clone(false);
  back.name = `${screenMesh.name || "screen"}_back`;
  back.material = new MeshStandardMaterial({
    color: new Color("#050505"),
    metalness: 0.15,
    roughness: 0.9,
    side: BackSide,
    envMapIntensity: 0.2,
  });
  back.castShadow = true;
  back.receiveShadow = true;
  screenMesh.parent?.add(back);
}

function styleMeshes(root: Object3D, screenTexture: Texture) {
  let peripheralIndex = 0;
  const screenMeshes: Mesh[] = [];

  root.traverse((obj) => {
    const mesh = obj as Mesh;
    if (!mesh.isMesh) return;

    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.geometry?.computeVertexNormals();

    const role = roleFromName(mesh.name || mesh.parent?.name || "");
    const base = STYLES[role] ?? STYLES.body;

    let color = base.color;
    if (role === "peripheral") {
      color = PERIPHERAL_VARIANTS[peripheralIndex % PERIPHERAL_VARIANTS.length]!;
      peripheralIndex += 1;
    }

    if (role === "screen") {
      applyScreenUVs(mesh);
      mesh.material = new MeshStandardMaterial({
        map: screenTexture,
        color: new Color("#ffffff"),
        metalness: 0.05,
        roughness: 0.28,
        emissiveMap: screenTexture,
        emissive: new Color("#ffffff"),
        emissiveIntensity: 0.45,
        envMapIntensity: 0.35,
        side: FrontSide,
      });
      screenMeshes.push(mesh);
      return;
    }

    mesh.material = new MeshStandardMaterial({
      color: new Color(color),
      metalness: base.metalness,
      roughness: base.roughness,
      envMapIntensity: 1.2,
      emissive: new Color(base.emissive ?? "#000000"),
      emissiveIntensity: base.emissiveIntensity ?? 0,
    });
  });

  for (const screen of screenMeshes) {
    addBlackScreenBack(screen);
  }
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
