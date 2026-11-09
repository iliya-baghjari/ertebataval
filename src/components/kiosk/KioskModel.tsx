"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, useTexture } from "@react-three/drei";
import type { Group } from "three";
import { ClampToEdgeWrapping, SRGBColorSpace } from "three";

type KioskModelProps = {
  screenTextureUrl?: string;
};

export function KioskModel({
  screenTextureUrl = "/products/0a4ee4ba-5a4b-4890-9384-d4f8e333a071.jpg",
}: KioskModelProps) {
  const group = useRef<Group>(null);
  const texture = useTexture(screenTextureUrl);

  useMemo(() => {
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 8;
    texture.wrapS = ClampToEdgeWrapping;
    texture.wrapT = ClampToEdgeWrapping;
    texture.center.set(0.5, 0.58);
    texture.repeat.set(0.42, 0.55);
    texture.offset.set(0.29, 0.28);
    texture.needsUpdate = true;
  }, [texture]);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();
    group.current.rotation.y = Math.sin(t * 0.25) * 0.15;
    // Keep vertical bob tiny so the screen top stays inside the frame
    group.current.position.y = -1.12 + Math.sin(t * 0.55) * 0.02;
  });

  return (
    <group ref={group} position={[0, -1.12, 0]} scale={0.98}>
      <RoundedBox
        args={[0.72, 1.55, 0.48]}
        radius={0.04}
        smoothness={4}
        position={[0, 0.78, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#141414" roughness={0.55} metalness={0.35} />
      </RoundedBox>

      <mesh position={[0, 0.55, 0.245]}>
        <boxGeometry args={[0.28, 0.025, 0.01]} />
        <meshStandardMaterial color="#050505" roughness={0.8} />
      </mesh>

      <RoundedBox
        args={[0.82, 0.12, 0.58]}
        radius={0.03}
        smoothness={4}
        position={[0, 1.62, 0.06]}
        castShadow
      >
        <meshStandardMaterial color="#1a1a1a" roughness={0.4} metalness={0.45} />
      </RoundedBox>

      <mesh position={[-0.22, 1.69, 0.12]} rotation={[-Math.PI / 2, 0, 0]}>
        <boxGeometry args={[0.22, 0.18, 0.02]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.6} roughness={0.3} />
      </mesh>

      <group position={[0.24, 1.72, 0.12]} rotation={[-0.35, 0.2, 0.08]}>
        <RoundedBox args={[0.14, 0.22, 0.05]} radius={0.015} smoothness={3}>
          <meshStandardMaterial color="#f27a1a" roughness={0.45} metalness={0.2} />
        </RoundedBox>
        <mesh position={[0, 0.04, 0.028]}>
          <planeGeometry args={[0.1, 0.08]} />
          <meshStandardMaterial
            color="#111827"
            emissive="#1f6feb"
            emissiveIntensity={0.25}
          />
        </mesh>
      </group>

      <RoundedBox
        args={[0.78, 1.28, 0.08]}
        radius={0.045}
        smoothness={4}
        position={[0, 2.35, -0.02]}
        castShadow
      >
        <meshStandardMaterial color="#141414" roughness={0.55} metalness={0.35} />
      </RoundedBox>

      <mesh position={[0, 2.35, 0.025]}>
        <planeGeometry args={[0.68, 1.16]} />
        <meshStandardMaterial
          map={texture}
          emissiveMap={texture}
          emissive="#ffffff"
          emissiveIntensity={0.35}
          roughness={0.35}
          metalness={0.05}
        />
      </mesh>

      <mesh position={[0, 2.92, 0.025]}>
        <circleGeometry args={[0.015, 16]} />
        <meshStandardMaterial color="#333333" />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <circleGeometry args={[0.85, 48]} />
        <meshStandardMaterial color="#9aa6b5" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}
