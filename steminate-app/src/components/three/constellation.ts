/** Deterministic constellation generator shared by the hero scene. */

export interface Node {
  position: [number, number, number];
  accent: boolean;
}

export interface Edge {
  a: number;
  b: number;
  seed: number;
}

export interface Constellation {
  nodes: Node[];
  edges: Edge[];
}

/** Small seeded PRNG so the layout is stable across renders. */
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Build a network of nodes spread through a flattened volume, connecting each
 * node to its nearest neighbours so the graph reads as a connected constellation.
 */
export function buildConstellation(count: number, seed = 7): Constellation {
  const rand = mulberry32(seed);
  const nodes: Node[] = [];

  for (let i = 0; i < count; i++) {
    const x = (rand() - 0.5) * 12;
    const y = (rand() - 0.5) * 6.2;
    const z = (rand() - 0.5) * 5;
    nodes.push({
      position: [x, y, z],
      // ~1 in 6 nodes glow red, like a chapter "lighting up".
      accent: rand() > 0.84,
    });
  }

  const edges: Edge[] = [];
  const seen = new Set<string>();

  for (let i = 0; i < count; i++) {
    const dists: { j: number; d: number }[] = [];
    for (let j = 0; j < count; j++) {
      if (i === j) continue;
      const [ax, ay, az] = nodes[i].position;
      const [bx, by, bz] = nodes[j].position;
      const d = (ax - bx) ** 2 + (ay - by) ** 2 + (az - bz) ** 2;
      dists.push({ j, d });
    }
    dists.sort((p, q) => p.d - q.d);
    const links = 2 + Math.floor(rand() * 2); // 2–3 nearest neighbours
    for (let k = 0; k < links; k++) {
      const j = dists[k].j;
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (seen.has(key)) continue;
      seen.add(key);
      edges.push({ a: i, b: j, seed: rand() });
    }
  }

  return { nodes, edges };
}
