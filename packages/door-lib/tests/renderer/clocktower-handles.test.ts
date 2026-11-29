import assert from "node:assert/strict";
import { test } from "node:test";
import * as THREE from "three";
import { VanillaDoorScene } from "../../src/renderer/scene.ts";

// Use the real accessory builder without constructing a WebGL renderer.
const buildHandle = (clocktower: boolean, side: "left" | "right", face: "front" | "back") => {
  const scene = Object.assign(Object.create(VanillaDoorScene.prototype), {
    clocktower,
    activeHandleGroups: [],
    handleMaterial: new THREE.MeshStandardMaterial(),
  });
  return scene.createHandleGroup({ width: 3, handleX: side === "left" ? 2.26 : -2.26,
    side, face, handleProfileId: "knob-round" }) as THREE.Group;
};

test("clocktower handles are vertically centered, 9% from the seam and scaled on both faces", () => {
  for (const side of ["left", "right"] as const) {
    for (const face of ["front", "back"] as const) {
      const group = buildHandle(true, side, face);
      const hingeX = side === "left" ? -3 : 3;
      assert.equal(group.position.y, 0);
      assert.ok(Math.abs(Math.abs(hingeX + group.position.x) / 3 - 0.09) < 1e-9);
      assert.deepEqual(group.scale.toArray(), [0.53, 0.65, 0.7]);
      assert.equal(group.rotation.y, face === "back" ? Math.PI : 0);
    }
  }
});

test("other doors retain their previous handle placement and scale", () => {
  const group = buildHandle(false, "left", "front");
  assert.equal(group.position.x, 2.8);
  assert.equal(group.position.y, -0.02);
  assert.deepEqual(group.scale.toArray(), [1, 1, 1]);
});
