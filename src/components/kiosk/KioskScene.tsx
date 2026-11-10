"use client";

import { Suspense, Component, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import { KioskModel } from "./KioskModel";

function SceneFallback() {
  return (
    <mesh position={[0, 0.35, 0]}>
      <boxGeometry args={[0.7, 2.3, 0.45]} />
      <meshStandardMaterial color="#1a1a1a" />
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
          camera={{ position: [2.7, 1.05, 4.1], fov: 34 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);
          }}
          className="!bg-transparent"
        >
          <ambientLight intensity={0.8} />
          <directionalLight position={[4, 7, 3]} intensity={1.35} />
          <directionalLight position={[-3, 2, -2]} intensity={0.45} color="#5eb8ef" />
          <hemisphereLight args={["#f8fbff", "#c5d7e8", 0.5]} />
          <Suspense fallback={<SceneFallback />}>
            <KioskModel />
            <ContactShadows
              position={[0, -1.15, 0]}
              opacity={0.35}
              scale={9}
              blur={2.8}
              far={4.5}
            />
          </Suspense>
          <OrbitControls
            enablePan={false}
            enableZoom={false}
            enableRotate
            autoRotate
            autoRotateSpeed={0.55}
            minPolarAngle={Math.PI / 3.5}
            maxPolarAngle={Math.PI / 2.05}
            target={[0, 0.45, 0]}
            makeDefault
          />
        </Canvas>
      </CanvasErrorBoundary>
      <p className="pointer-events-none absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full bg-brand-navy/75 px-3 py-1 text-[11px] tracking-wide text-white/90 backdrop-blur-sm">
        بکشید تا بچرخد · ← ۳۶۰° →
      </p>
    </div>
  );
}
