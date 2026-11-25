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

const MODEL_URL = "/models/kiosk.glb";
const TARGET_HEIGHT = 2.45;

const BODY = new Color("#3d4654");
const ACCENT = new Color("#295cab");

function styleMeshes(root: Object3D) {
  root.traverse((obj) => {
    const mesh = obj as Mesh;
    if (!mesh.isMesh) return;

    mesh.castShadow = true;
    mesh.receiveShadow = true;

    if (mesh.geometry && !mesh.geometry.getAttribute("normal")) {
      mesh.geometry.computeVertexNormals();
    } else if (mesh.geometry) {
      mesh.geometry.computeVertexNormals();
    }

    const material = new MeshStandardMaterial({
      color: BODY,
      metalness: 0.35,
      roughness: 0.42,
      envMapIntensity: 1.15,
    });

    // Slight navy tint on smaller peripheral parts (terminals / trays)
    const box = new Box3().setFromObject(mesh);
    const size = new Vector3();
    box.getSize(size);
    if (size.y < 0.35 && size.x * size.z < 0.35) {
      material.color = ACCENT.clone();
      material.metalness = 0.25;
      material.roughness = 0.38;
    }

    mesh.material = material;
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
