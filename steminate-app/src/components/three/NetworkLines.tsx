import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { Constellation } from "./constellation";

const vertex = /* glsl */ `
  attribute float aProgress;
  attribute float aSeed;
  varying float vProgress;
  varying float vSeed;
  void main() {
    vProgress = aProgress;
    vSeed = aSeed;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragment = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  varying float vProgress;
  varying float vSeed;
  void main() {
    float base = 0.10;
    float speed = 0.28;
    float head = fract(uTime * speed + vSeed);
    float d = abs(vProgress - head);
    d = min(d, 1.0 - d);
    float pulse = smoothstep(0.14, 0.0, d);
    vec3 col = mix(uColorA, uColorB, vProgress);
    float alpha = (base + pulse * 0.95) * uOpacity;
    gl_FragColor = vec4(col, alpha);
  }
`;

interface Props {
  data: Constellation;
  opacity?: number;
}

/** Faint network edges with a bright data-flow pulse travelling along each line. */
export default function NetworkLines({ data, opacity = 1 }: Props) {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const geometry = useMemo(() => {
    const { nodes, edges } = data;
    const positions = new Float32Array(edges.length * 2 * 3);
    const progress = new Float32Array(edges.length * 2);
    const seeds = new Float32Array(edges.length * 2);

    edges.forEach((e, i) => {
      const a = nodes[e.a].position;
      const b = nodes[e.b].position;
      positions.set(a, i * 6);
      positions.set(b, i * 6 + 3);
      progress[i * 2] = 0;
      progress[i * 2 + 1] = 1;
      seeds[i * 2] = e.seed;
      seeds[i * 2 + 1] = e.seed;
    });

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aProgress", new THREE.BufferAttribute(progress, 1));
    geo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    return geo;
  }, [data]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color("#4D8DFF") },
      uColorB: { value: new THREE.Color("#FF4D4D") },
      uOpacity: { value: opacity },
    }),
    [opacity],
  );

  useFrame((_, delta) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value += delta;
      matRef.current.uniforms.uOpacity.value = opacity;
    }
  });

  return (
    <lineSegments geometry={geometry}>
      <shaderMaterial
        ref={matRef}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </lineSegments>
  );
}
