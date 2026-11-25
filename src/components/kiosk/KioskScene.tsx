"use client";

import { Suspense, Component, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  OrbitControls,
} from "@react-three/drei";
import { KioskModel } from "./KioskModel";

function SceneFallback() {
  return (
    <mesh position={[0, 0.35, 0]}>
      <boxGeometry args={[0.7, 2.3, 0.45]} />
      <meshStandardMaterial color="#3d4654" metalness={0.3} roughness={0.45} />
    </mesh>
  );
}

class CanvasErrorBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

type KioskSceneProps = {
  onError?: () => void;
};

export function KioskScene({ onError }: KioskSceneProps) {
  return (
    <div className="relative h-full min-h-[420px] w-full">
      <CanvasErrorBoundary onError={() => onError?.()}>
        <Canvas
          camera={{ position: [3.1, 1.2, 4.4], fov: 34 }}
          dpr={[1, 1.5]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            stencil: false,
          }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);
            gl.toneMappingExposure = 1.2;
          }}
          className="!bg-transparent"
        >
          <ambientLight intensity={1.15} />
          <hemisphereLight args={["#ffffff", "#9eb6d1", 0.85]} />
          <directionalLight
            position={[4.5, 7.5, 3.5]}
            intensity={2.1}
            castShadow
            color="#ffffff"
          />
          <directionalLight
            position={[-4, 3.5, -2.5]}
            intensity={1.05}
            color="#8ec8f5"
          />
          <directionalLight
            position={[0.5, 2.2, 5]}
            intensity={0.75}
            color="#ffe8d2"
          />
          <spotLight
            position={[2, 6, 2]}
            angle={0.45}
            penumbra={0.6}
            intensity={1.4}
            color="#ffffff"
          />
          <Suspense fallback={<SceneFallback />}>
            <Environment preset="city" environmentIntensity={0.55} />
            <KioskModel />
            <ContactShadows
              position={[0, -1.15, 0]}
              opacity={0.42}
              scale={10}
              blur={2.4}
              far={5}
            />
          </Suspense>
          <OrbitControls
            enablePan={false}
            enableZoom
            enableRotate
            autoRotate
            autoRotateSpeed={0.55}
            minDistance={2.2}
            maxDistance={8}
            minPolarAngle={Math.PI / 4.2}
            maxPolarAngle={Math.PI / 1.95}
            target={[0, 0.35, 0]}
            makeDefault
          />
        </Canvas>
      </CanvasErrorBoundary>
      <p className="pointer-events-none absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-md bg-brand-navy/75 px-3 py-1 text-[11px] tracking-wide text-white/90 backdrop-blur-sm">
        بکشید تا بچرخد · اسکرول برای بزرگ‌نمایی · چرخش خودکار
      </p>
    </div>
  );
}
