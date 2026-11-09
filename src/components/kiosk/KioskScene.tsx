"use client";

import { Suspense, Component, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import { KioskModel } from "./KioskModel";

function SceneFallback() {
  return (
    <mesh position={[0, 0.4, 0]}>
      <boxGeometry args={[0.7, 2.4, 0.45]} />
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
    <div className="relative h-full min-h-[480px] w-full">
      <CanvasErrorBoundary onError={() => onError?.()}>
        <Canvas
          // Pull back and look at mid-kiosk so the screen top stays in frame
          camera={{ position: [2.9, 0.95, 4.35], fov: 36 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);
          }}
          className="!bg-transparent touch-none"
        >
          <ambientLight intensity={0.75} />
          <directionalLight position={[4, 6, 3]} intensity={1.4} />
          <directionalLight position={[-3, 2, -2]} intensity={0.4} color="#9ec5ff" />
          <hemisphereLight args={["#f5f8fc", "#9aa6b5", 0.45]} />
          <Suspense fallback={<SceneFallback />}>
            <KioskModel />
            <ContactShadows
              position={[0, -1.05, 0]}
              opacity={0.4}
              scale={8}
              blur={2.4}
              far={4}
            />
          </Suspense>
          <OrbitControls
            enablePan={false}
            enableZoom={false}
            minPolarAngle={Math.PI / 3.4}
            maxPolarAngle={Math.PI / 2.05}
            target={[0, 0.55, 0]}
          />
        </Canvas>
      </CanvasErrorBoundary>
      <p className="pointer-events-none absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full bg-white/80 px-3 py-1 text-xs text-brand-navy/70 shadow-sm backdrop-blur-sm">
        برای چرخش بکشید
      </p>
    </div>
  );
}
