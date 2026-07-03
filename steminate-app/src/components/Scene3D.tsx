import { Suspense, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor, AdaptiveDpr } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";
import { buildConstellation } from "./three/constellation";
import NetworkLines from "./three/NetworkLines";
import Nodes from "./three/Nodes";
import Particles from "./three/Particles";
import { useIsMobile } from "../hooks/useMediaQuery";

interface Scene3DProps {
  /** Lower everything on small screens so phones stay smooth. */
  quality?: "high" | "low";
}

/** Auto-rotate + tilt the whole network gently toward the pointer. */
function Rig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y += delta * 0.045;
    const targetX = pointer.y * 0.18;
    g.rotation.x += (targetX - g.rotation.x) * 0.04;
    g.position.x += (pointer.x * 0.6 - g.position.x) * 0.04;
    g.position.y += (pointer.y * 0.35 - g.position.y) * 0.04;
  });

  return <group ref={group}>{children}</group>;
}

export default function Scene3D({ quality }: Scene3DProps) {
  const autoMobile = useIsMobile();
  const low = quality === "low" || (quality === undefined && autoMobile);

  const nodeCount = low ? 12 : 22;
  const particleCount = low ? 320 : 1100;
  const [dpr, setDpr] = useState<number>(low ? 1.2 : 1.75);

  const data = useMemo(() => buildConstellation(nodeCount, 11), [nodeCount]);

  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 9], fov: 52 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%" }}
    >
      <PerformanceMonitor
        onDecline={() => setDpr((d) => Math.max(0.9, d - 0.3))}
        onIncline={() => setDpr((d) => Math.min(low ? 1.3 : 1.9, d + 0.2))}
      />
      {/* Transparent canvas: additive glows composite over the video backdrop.
          Fog fades distant particles toward the base colour for depth. */}
      <fog attach="fog" args={["#070B14", 10, 24]} />

      <Suspense fallback={null}>
        <Rig>
          <Particles count={particleCount} />
          <NetworkLines data={data} />
          <Nodes data={data} />
        </Rig>

        <EffectComposer enableNormalPass={false} multisampling={low ? 0 : 4}>
          <Bloom
            intensity={low ? 0.9 : 1.35}
            luminanceThreshold={0.12}
            luminanceSmoothing={0.9}
            mipmapBlur
            radius={0.75}
          />
        </EffectComposer>
      </Suspense>

      <AdaptiveDpr pixelated={false} />
    </Canvas>
  );
}
