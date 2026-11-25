"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import {
  Box3,
  Color,
  MeshStandardMaterial,
  Vector3,
  type Group,
  type Mesh,
  type Object3D,
} from "three";

/** Cache-bust so the re-exported multi-part GLB replaces the old single mesh. */
const MODEL_URL = "/models/kiosk.glb?v=multicolor-1";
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
    color: "#295cab",
    metalness: 0.15,
    roughness: 0.28,
    emissive: "#1e4a8c",
    emissiveIntensity: 0.35,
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

function styleMeshes(root: Object3D) {
  let peripheralIndex = 0;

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

    mesh.material = new MeshStandardMaterial({
      color: new Color(color),
      metalness: base.metalness,
      roughness: base.roughness,
      envMapIntensity: 1.2,
      emissive: new Color(base.emissive ?? "#000000"),
      emissiveIntensity: base.emissiveIntensity ?? 0,
    });
  });
}

export function KioskModel() {
  const { scene } = useGLTF(MODEL_URL);
  const group = useRef<Group>(null);
  const model = useMemo(() => {
    const cloned = scene.clone(true);
    styleMeshes(cloned);
    return cloned;
  }, [scene]);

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
