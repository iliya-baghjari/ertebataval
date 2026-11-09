"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, OrbitControls } from "@react-three/drei";
import { KioskModel } from "./KioskModel";

function SceneFallback() {
  return (
    <mesh>
      <boxGeometry args={[0.6, 1.8, 0.4]} />
      <meshStandardMaterial color="#1a1a1a" />
    </mesh>
  );
}

export function KioskScene() {
  return (
    <div className="relative h-full min-h-[420px] w-full animate-drift">
      <Canvas
        camera={{ position: [2.4, 1.6, 3.2], fov: 35 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true }}
        className="!bg-transparent"
      >
        <color attach="background" args={["transparent"]} />
        <ambientLight intensity={0.65} />
        <directionalLight
          position={[4, 6, 3]}
          intensity={1.35}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <directionalLight position={[-3, 2, -2]} intensity={0.35} color="#9ec5ff" />
        <Suspense fallback={<SceneFallback />}>
          <KioskModel />
          <Environment preset="city" />
          <ContactShadows
            position={[0, -1.05, 0]}
            opacity={0.45}
            scale={8}
            blur={2.6}
            far={4}
          />
        </Suspense>
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          minPolarAngle={Math.PI / 3.2}
          maxPolarAngle={Math.PI / 2.1}
          autoRotate={false}
          target={[0, 0.35, 0]}
        />
      </Canvas>
      <p className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 text-xs tracking-wide text-muted-foreground">
        Drag to rotate
      </p>
    </div>
  );
}
