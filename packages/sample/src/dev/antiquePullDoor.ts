import * as THREE from 'three';
import { createAgedHandleMaterial } from '../../../door-lib/src/handleModel.ts';

// Piecewise UV mapping preserves the existing artwork while reducing its plain border.
const mapBorder = (value: number, low: number, high: number, border: number) => {
  if (value <= border) return value / border * low;
  if (value >= 1 - border) return high + (value - (1 - border)) / border * (1 - high);
  return low + (value - border) / (1 - 2 * border) * (high - low);
};

const createSlabGeometry = () => {
  // Segments land exactly on the new 8%/4% boundaries; no image resampling needed.
  const geometry = new THREE.BoxGeometry(3, 6, 0.16, 50, 100, 1);
  const uv = geometry.getAttribute('uv');
  const changed = new Set<number>();
  for (const group of geometry.groups) {
    if ((group.materialIndex ?? 0) < 4) continue;
    for (let i = group.start; i < group.start + group.count; i++) {
      const vertex = geometry.index!.getX(i);
      if (changed.has(vertex)) continue;
      changed.add(vertex);
      // Source v7 artwork bounds; top/bottom values account for its small offset.
      uv.setXY(vertex, mapBorder(uv.getX(vertex), 0.15, 0.85, 0.08), mapBorder(uv.getY(vertex), 0.077, 0.933, 0.04));
    }
  }
  uv.needsUpdate = true;
  return geometry;
};

export function createAntiquePullLeaf(model: THREE.Object3D, frontMap?: THREE.Texture, backMap?: THREE.Texture, carving?: THREE.Texture) {
  const hinge = new THREE.Group();
  hinge.position.x = 1.5;
  const face = (map?: THREE.Texture) => new THREE.MeshStandardMaterial({ map: map ?? null, color: map ? '#ffffff' : '#541f24', roughness: 0.85 });
  // The edge samples the plain outer stile of the front map.
  const edgeMap = frontMap?.clone();
  if (edgeMap) { edgeMap.repeat.x = 0.025; edgeMap.offset.x = 0.015; edgeMap.needsUpdate = true; }
  const edge = face(edgeMap);
  const door = new THREE.Mesh(createSlabGeometry(), [edge, edge, edge, edge, face(frontMap), face(backMap)]);
  door.position.x = -1.5;
  hinge.add(door);
  const brass = new Set<THREE.MeshStandardMaterial>();
  const pull = (back: boolean) => {
    const mount = new THREE.Group();
    const object = model.clone(true);
    const bounds = new THREE.Box3().setFromObject(object);
    const center = bounds.getCenter(new THREE.Vector3());
    const scale = 1.45 / bounds.getSize(new THREE.Vector3()).y;
    object.scale.multiplyScalar(scale);
    object.position.sub(center.multiplyScalar(scale));
    object.traverse((node) => {
      if (!(node instanceof THREE.Mesh)) return;
      const material = createAgedHandleMaterial();
      material.color.set('#8e7853');
      material.metalness = 0.78;
      material.roughness = 0.70;
      material.envMapIntensity = 0.45;
      brass.add(material);
      node.material = material;
    });
    mount.add(object);
    // Seat the lowest point against the face, leaving the grip projecting outward.
    const centered = new THREE.Box3().setFromObject(object);
    object.position.z += 0.085 - centered.min.z;
    // Center the pull in the narrower plain stile, leaving room for dense ornament.
    mount.position.set(-2.88, -0.25, 0);
    mount.rotation.y = back ? Math.PI : 0;
    hinge.add(mount);
    return mount;
  };
  const frontPull = pull(false);
  const backPull = pull(true);
  const relief = new THREE.Group();
  relief.position.x = -1.5;
  hinge.add(relief);
  let surface: THREE.MeshStandardMaterial | undefined;
  let trim: THREE.MeshStandardMaterial | undefined;
  if (carving) {
    const field = new THREE.Mesh(new THREE.PlaneGeometry(2.52, 5.52), new THREE.MeshStandardMaterial({
      map: carving, bumpMap: carving, bumpScale: 0.018, color: '#bc7577',
      roughness: 0.76, envMapIntensity: 0.28,
    }));
    surface = field.material;
    field.name = 'carved-field';
    field.position.z = 0.081;
    relief.add(field);
    // Sample plain wood from the back stile for the raised rails and muntins.
    const grain = backMap?.clone();
    if (grain) {
      grain.offset.set(0.51, 0.09);
      grain.repeat.set(0.05, 0.82);
      grain.needsUpdate = true;
    }
    const wood = new THREE.MeshStandardMaterial({
      map: grain ?? null, color: '#aa7777', roughness: 0.72, envMapIntensity: 0.32,
    });
    trim = wood;
    const bar = (x: number, y: number, width: number, height: number, depth: number) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), wood);
      mesh.position.set(x, y, 0.08 + depth / 2);
      relief.add(mesh);
    };
    for (const sign of [-1, 1]) {
      bar(sign * 1.38, 0, 0.24, 6, 0.025);
      bar(0, sign * 2.88, 2.52, 0.24, 0.025);
      bar(sign * 1.25, 0, 0.02, 5.52, 0.014);
      bar(0, sign * 2.75, 2.48, 0.02, 0.014);
    }
    for (const x of [-0.63, 0, 0.63]) bar(x, 0, 0.046, 5.48, 0.023);
  }
  const setCarved = (enabled: boolean) => {
    relief.visible = enabled && !!carving;
    frontPull.position.z = relief.visible ? 0.02 : 0;
  };
  setCarved(true);
  const setFinish = (darkMap: THREE.Texture | null) => {
    if (!surface || !trim || !carving) return;
    surface.map = surface.bumpMap = darkMap ?? carving;
    surface.color.set(darkMap ? '#ff484b' : '#bc7577');
    surface.bumpScale = darkMap ? 0.034 : 0.018;
    surface.envMapIntensity = darkMap ? 0.15 : 0.28;
    // Keep the ridges luminous without lifting the recesses with room reflections.
    if (darkMap) surface.color.r *= 2.18;
    trim.color.set(darkMap ? '#df4245' : '#aa7777');
    trim.envMapIntensity = darkMap ? 0.13 : 0.32;
    for (const material of new Set(door.material)) {
      material.color.set(darkMap ? '#a63238' : '#ffffff');
      material.envMapIntensity = darkMap ? 0.18 : 1;
    }
    for (const material of brass) {
      material.color.set(darkMap ? '#465f4b' : '#8e7853');
      material.roughness = darkMap ? 0.84 : 0.7;
      material.envMapIntensity = darkMap ? 0.24 : 0.45;
      material.metalness = darkMap ? 0.67 : 0.78;
    }
  };
  return { hinge, frontPull, backPull, setCarved, setFinish };
}
