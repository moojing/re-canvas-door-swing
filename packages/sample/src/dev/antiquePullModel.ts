import * as THREE from 'three';
import type { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

// A turned grip with two wall returns for checkouts without a private GLB.
export function createTurnedPull() {
  const scene = new THREE.Group();
  const profile = [
    [0, 0.65], [0.044, 0.65], [0.044, 0.44], [0.062, 0.43],
    [0.062, 0.4], [0.044, 0.38], [0.078, 0.24], [0.09, 0],
  ];
  const points = [...profile, ...profile.slice(0, -1).reverse().map(([r, y]) => [r, -y])];
  const grip = new THREE.Mesh(new THREE.LatheGeometry(
    points.reverse().map(([r, y]) => new THREE.Vector2(r, y)), 24,
  ));
  grip.position.z = 0.20;
  scene.add(grip);
  for (const y of [-0.625, 0.625]) {
    for (const [radius, depth] of [[0.097, 0.03], [0.045, 0.22]]) {
      const part = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, depth, 24));
      part.rotation.x = Math.PI / 2;
      part.position.set(0, y, depth / 2);
      scene.add(part);
    }
  }
  return scene;
}

export async function loadAntiquePull(loader: GLTFLoader) {
  if (import.meta.env.DEV && import.meta.env.VITE_HAS_LOCAL_PULL && new URLSearchParams(location.search).get('pull') !== 'turned') {
    return loader.loadAsync('/local-models/antique-pull-handle.glb');
  }
  return { scene: createTurnedPull() };
}
