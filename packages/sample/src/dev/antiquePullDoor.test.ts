import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as THREE from 'three';
import { createAntiquePullLeaf } from './antiquePullDoor.ts';

test('pulls fit both faces, stay off the hinge and follow the leaf', () => {
  const model = new THREE.Group();
  model.add(new THREE.Mesh(new THREE.BoxGeometry(0.2, 2, 0.3), new THREE.MeshStandardMaterial()));
  const { hinge, frontPull, backPull } = createAntiquePullLeaf(model);
  hinge.updateMatrixWorld(true);
  const a = new THREE.Box3().setFromObject(frontPull);
  const b = new THREE.Box3().setFromObject(backPull);
  assert.ok(Math.abs(a.getSize(new THREE.Vector3()).y - 1.45) < 1e-6);
  assert.ok(a.min.z >= 0.08 && b.max.z <= -0.08);
  assert.ok(Math.abs(a.getCenter(new THREE.Vector3()).x - b.getCenter(new THREE.Vector3()).x) < 1e-6);
  // Both grips and bases must fit within the new 8%-wide plain latch stile.
  for (const bounds of [a, b]) {
    assert.ok(bounds.min.x >= -1.5, 'pull stays inside the slab edge');
    assert.ok(bounds.max.x <= -1.5 + 3 * 0.08, 'pull clears the ornament field');
  }
  const before = frontPull.getWorldPosition(new THREE.Vector3());
  hinge.rotation.y = Math.PI / 3;
  hinge.updateMatrixWorld(true);
  assert.ok(frontPull.getWorldPosition(new THREE.Vector3()).distanceTo(before) > 2);
  assert.equal(frontPull.rotation.y, 0);
  assert.equal(backPull.rotation.y, Math.PI);
});


test('ornament starts at equal physical borders on all four sides', () => {
  const model = new THREE.Group();
  model.add(new THREE.Mesh(new THREE.BoxGeometry(0.2, 2, 0.3), new THREE.MeshStandardMaterial()));
  const { hinge } = createAntiquePullLeaf(model);
  const slab = hinge.children.find(node => node instanceof THREE.Mesh) as THREE.Mesh;
  const positions = slab.geometry.getAttribute('position');
  const uv = slab.geometry.getAttribute('uv');
  const frontUv = (x: number, y: number) => {
    for (let i = 0; i < positions.count; i++) {
      if (Math.abs(positions.getX(i) - x) < 1e-5 && Math.abs(positions.getY(i) - y) < 1e-5 && positions.getZ(i) > 0.079) {
        return [uv.getX(i), uv.getY(i)];
      }
    }
    throw new Error('Missing face vertex');
  };
  // 0.24 world units on a 3×6 slab: 8% horizontally, 4% vertically.
  assert.ok(Math.abs(frontUv(-1.26, 0)[0] - 0.15) < 1e-5);
  assert.ok(Math.abs(frontUv(1.26, 0)[0] - 0.85) < 1e-5);
  assert.ok(Math.abs(frontUv(0, -2.76)[1] - 0.077) < 1e-5);
  assert.ok(Math.abs(frontUv(0, 2.76)[1] - 0.933) < 1e-5);
});

test('the new carving keeps both mounting pads clear and switches without moving the hinge', () => {
  const model = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.45, 0.35), new THREE.MeshStandardMaterial());
  const { hinge, frontPull, setCarved } = createAntiquePullLeaf(model, new THREE.Texture(), new THREE.Texture(), new THREE.Texture());
  hinge.rotation.y = 0.6;
  setCarved(false);
  const originalZ = frontPull.position.z;
  setCarved(true);
  assert.equal(hinge.rotation.y, 0.6);
  hinge.rotation.y = 0;
  hinge.updateMatrixWorld(true);
  const pad = new THREE.Box3().setFromObject(frontPull);
  const field = new THREE.Box3().setFromObject(hinge.getObjectByName('carved-field')!);
  assert.ok(pad.max.x < field.min.x && pad.min.x > -1.5);
  assert.ok(Math.abs(field.min.x + 1.5 - (field.min.y + 3)) < 1e-5);
  assert.ok(Math.abs(pad.min.z - 0.105) < 0.001);
  setCarved(false);
  assert.equal(frontPull.position.z, originalZ);
});

test('the bundled turned pull fits the plain stile on both sides', async () => {
  const { createTurnedPull } = await import('./antiquePullModel.ts');
  const { hinge, frontPull, backPull } = createAntiquePullLeaf(
    createTurnedPull(), new THREE.Texture(), new THREE.Texture(), new THREE.Texture(),
  );
  hinge.updateMatrixWorld(true);
  for (const pull of [frontPull, backPull]) {
    const bounds = new THREE.Box3().setFromObject(pull);
    assert.ok(bounds.min.x >= -1.5 && bounds.max.x <= -1.26);
  }
});
