"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, useTexture } from "@react-three/drei";
import * as THREE from "three";

type KioskModelProps = {
  screenTextureUrl?: string;
};

export function KioskModel({
  screenTextureUrl = "/products/0a4ee4ba-5a4b-4890-9384-d4f8e333a071.jpg",
}: KioskModelProps) {
  const group = useRef<THREE.Group>(null);
  const texture = useTexture(screenTextureUrl);

  const screenMaterial = useMemo(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    texture.wrapS = THREE.ClampToEdgeWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    // Crop the product photo toward the screen area for a cleaner UI look
    texture.center.set(0.5, 0.58);
    texture.repeat.set(0.42, 0.55);
    texture.offset.set(0.29, 0.28);
    return new THREE.MeshStandardMaterial({
      map: texture,
      emissiveMap: texture,
      emissive: new THREE.Color("#ffffff"),
      emissiveIntensity: 0.35,
      roughness: 0.35,
      metalness: 0.05,
    });
  }, [texture]);

  const bodyMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#141414",
        roughness: 0.55,
        metalness: 0.35,
      }),
    []
  );

  const ledgeMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#1a1a1a",
        roughness: 0.4,
        metalness: 0.45,
      }),
    []
  );

  const accentMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#f27a1a",
        roughness: 0.45,
        metalness: 0.2,
      }),
    []
  );

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();
    group.current.rotation.y = Math.sin(t * 0.25) * 0.18;
    group.current.position.y = Math.sin(t * 0.6) * 0.04;
  });

  return (
    <group ref={group} position={[0, -1.05, 0]} scale={1.05}>
      {/* Pedestal base */}
      <RoundedBox
        args={[0.72, 1.55, 0.48]}
        radius={0.04}
        smoothness={4}
        position={[0, 0.78, 0]}
        castShadow
        receiveShadow
      >
        <primitive object={bodyMaterial} attach="material" />
      </RoundedBox>

      {/* Receipt slot */}
      <mesh position={[0, 0.55, 0.245]}>
        <boxGeometry args={[0.28, 0.025, 0.01]} />
        <meshStandardMaterial color="#050505" roughness={0.8} />
      </mesh>

      {/* Mid ledge / control deck */}
      <RoundedBox
        args={[0.82, 0.12, 0.58]}
        radius={0.03}
        smoothness={4}
        position={[0, 1.62, 0.06]}
        castShadow
      >
        <primitive object={ledgeMaterial} attach="material" />
      </RoundedBox>

      {/* Scanner plate */}
      <mesh position={[-0.22, 1.69, 0.12]} rotation={[-Math.PI / 2, 0, 0]}>
        <boxGeometry args={[0.22, 0.18, 0.02]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* Orange POS terminal */}
      <group position={[0.24, 1.72, 0.12]} rotation={[-0.35, 0.2, 0.08]}>
        <RoundedBox args={[0.14, 0.22, 0.05]} radius={0.015} smoothness={3}>
          <primitive object={accentMaterial} attach="material" />
        </RoundedBox>
        <mesh position={[0, 0.04, 0.028]}>
          <planeGeometry args={[0.1, 0.08]} />
          <meshStandardMaterial color="#111827" emissive="#1f6feb" emissiveIntensity={0.25} />
        </mesh>
      </group>

      {/* Screen bezel */}
      <RoundedBox
        args={[0.78, 1.28, 0.08]}
        radius={0.045}
        smoothness={4}
        position={[0, 2.35, -0.02]}
        castShadow
      >
        <primitive object={bodyMaterial} attach="material" />
      </RoundedBox>

      {/* Active display */}
      <mesh position={[0, 2.35, 0.025]}>
        <planeGeometry args={[0.68, 1.16]} />
        <primitive object={screenMaterial} attach="material" />
      </mesh>

      {/* Camera dot */}
      <mesh position={[0, 2.92, 0.025]}>
        <circleGeometry args={[0.015, 16]} />
        <meshStandardMaterial color="#333" />
      </mesh>

      {/* Soft ground shadow disc */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <circleGeometry args={[0.85, 48]} />
        <meshStandardMaterial color="#9aa6b5" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}
