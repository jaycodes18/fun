import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { Constellation } from "./constellation";

interface Props {
  data: Constellation;
  opacity?: number;
}

/** Glowing city nodes — mostly blue, a few pulsing red — that bloom picks up. */
export default function Nodes({ data, opacity = 1 }: Props) {
  const groupRef = useRef<THREE.Group>(null);

  const blue = useMemo(() => new THREE.Color("#4D8DFF"), []);
  const red = useMemo(() => new THREE.Color("#FF4D4D"), []);
  const geo = useMemo(() => new THREE.SphereGeometry(0.055, 16, 16), []);

  const materials = useMemo(
    () =>
      data.nodes.map(
        (n) =>
          new THREE.MeshBasicMaterial({
            color: n.accent ? red : blue,
            transparent: true,
            toneMapped: false,
          }),
      ),
    [data, blue, red],
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const g = groupRef.current;
    if (!g) return;
    g.children.forEach((child, i) => {
      const node = data.nodes[i];
      const phase = i * 1.7;
      const speed = node.accent ? 1.6 : 1.1;
      const pulse = 0.5 + 0.5 * Math.sin(t * speed + phase);
      const scale = node.accent ? 1 + pulse * 0.9 : 0.85 + pulse * 0.4;
      child.scale.setScalar(scale);
      const mat = materials[i];
      mat.opacity = (node.accent ? 0.65 + pulse * 0.35 : 0.7 + pulse * 0.3) * opacity;
    });
  });

  return (
    <group ref={groupRef}>
      {data.nodes.map((n, i) => (
        <mesh key={i} geometry={geo} material={materials[i]} position={n.position} />
      ))}
    </group>
  );
}
