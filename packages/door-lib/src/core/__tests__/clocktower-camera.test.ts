import assert from "node:assert/strict";
import { test } from "node:test";
import { PerspectiveCamera, Vector3 } from "three";
import { getDoorEntrancePreset } from "../presets.ts";
import { getDoorEntranceAnimationConfig } from "../presetAnimation.ts";

for (const leave of [false, true]) {
  test(`clocktower ${leave ? "Leave" : "Enter"} keeps a centered fixed orientation and advances straight ahead`, () => {
    const config = getDoorEntranceAnimationConfig(getDoorEntrancePreset(leave
      ? "biohazard-1999-b03-clocktower-door-leave" : "biohazard-1999-b03-clocktower-door"));
    const state = (ms: number) => config.getState(ms / config.duration);
    const event = (id: string) => config.timelineEvents!.find(e => e.id === id)!.atMs;
    const project = (ms: number, x: number, y: number) => {
      const frame = state(ms);
      const camera = new PerspectiveCamera(60, 1.6, 0.1, 100);
      camera.position.set(...frame.cameraPosition);
      camera.lookAt(...frame.cameraTarget);
      camera.updateMatrixWorld();
      const p = new Vector3(x, y, 0.162).project(camera);
      return [(p.x + 1) * 640, (1 - p.y) * 400];
    };
    // MP4 closed landmarks at 1280×800; broad tolerances reflect dark/cropped edges.
    assert.ok(Math.abs(project(0, 0, 0)[0] - 642) < 15);
    const hold = event("approach-end");
    assert.ok(Math.abs(project(hold, 0, 0)[0] - 640) < 1e-9);
    const width = project(hold, 3, 0)[0] - project(hold, -3, 0)[0];
    assert.ok(Math.abs(width - (leave ? 930 : 900)) < 50);
    state(hold).cameraPosition.forEach((v, i) =>
      assert.ok(Math.abs(v - state(event("hold-end")).cameraPosition[i]) < 1e-10));
    assert.ok(state(event("hold-end") + 200).cameraPosition[2] < state(event("hold-end")).cameraPosition[2]);
    for (let ms = 0; ms <= config.duration; ms += 40) {
      const frame = state(ms);
      assert.equal(frame.cameraPosition[0], 0);
      assert.equal(frame.cameraTarget[0], 0);
      assert.ok(Math.abs(frame.cameraPosition[1] - state(0).cameraPosition[1]) < 1e-10);
      const direction = new Vector3(...frame.cameraTarget).sub(new Vector3(...frame.cameraPosition)).normalize();
      assert.ok(direction.distanceTo(new Vector3(0, 0, -1)) < 1e-10);
    }
  });
}

for (const leave of [false, true]) {
  test(`clocktower ${leave ? "Leave" : "Enter"} builds forward speed continuously through the final passage`, () => {
    const config = getDoorEntranceAnimationConfig(getDoorEntrancePreset(leave
      ? "biohazard-1999-b03-clocktower-door-leave" : "biohazard-1999-b03-clocktower-door"));
    const start = config.timelineEvents!.find(e => e.id === "hold-end")!.atMs;
    const z = (ms: number) => config.getState(ms / config.duration).cameraPosition[2];
    const span = config.duration - start;
    const advances = Array.from({ length: 4 }, (_, i) =>
      z(start + span * i / 4) - z(start + span * (i + 1) / 4));
    assert.ok(advances.every((v, i) => v > 0 && (i === 0 || v > advances[i - 1])));
    // A clearly increasing final rush, rather than a near-uniform advance.
    assert.ok(advances[3] > advances[0] * 3);
    let previous = 0;
    for (let ms = start + 40; ms <= config.duration; ms += 40) {
      const speed = (z(ms - 40) - z(ms)) / 0.04;
      assert.ok(speed > previous);
      previous = speed;
    }
  });
}

for (const leave of [false, true]) {
  test(`clocktower ${leave ? "Leave" : "Enter"} visibly advances while the leaf is still opening`, () => {
    const config = getDoorEntranceAnimationConfig(getDoorEntrancePreset(leave
      ? "biohazard-1999-b03-clocktower-door-leave" : "biohazard-1999-b03-clocktower-door"));
    const event = (id: string) => config.timelineEvents!.find(e => e.id === id)!.atMs;
    const at = (ms: number) => config.getState(ms / config.duration);
    const start = event("hold-end");
    const midOpening = (start + event("passage")) / 2;
    const frame = at(midOpening);
    const angle = leave ? frame.doorAngle : frame.rightDoorAngle!;
    assert.ok(angle > 0.1 && angle < 0.9);
    const travel = at(start).cameraPosition[2] - frame.cameraPosition[2];
    const total = at(start).cameraPosition[2] - at(config.duration).cameraPosition[2];
    // Protect perceptible overlap, not merely a sub-pixel movement before full open.
    assert.ok(travel / total >= 0.04);
    assert.ok(at(start).cameraPosition[2] / frame.cameraPosition[2] > 1.035);
  });
}

for (const leave of [false, true]) {
  test(`clocktower ${leave ? "Leave" : "Enter"} halves the final advance after full opening`, () => {
    const config = getDoorEntranceAnimationConfig(getDoorEntrancePreset(leave
      ? "biohazard-1999-b03-clocktower-door-leave" : "biohazard-1999-b03-clocktower-door"));
    const event = (id: string) => config.timelineEvents!.find(e => e.id === id)!.atMs;
    assert.equal(event("passage"), leave ? 4320 : 4000);
    assert.equal(config.duration - event("passage"), leave ? 560 : 480);
    assert.equal(config.duration - event("fade-start"), 160);
    assert.equal(config.getState(1).fadeOut, 1);
  });
}

for (const leave of [false, true]) {
  test(`clocktower ${leave ? "Leave" : "Enter"} advances about 20% faster around 78% progress`, () => {
    const config = getDoorEntranceAnimationConfig(getDoorEntrancePreset(leave
      ? "biohazard-1999-b03-clocktower-door-leave" : "biohazard-1999-b03-clocktower-door"));
    const start = config.timelineEvents!.find(e => e.id === "hold-end")!.atMs;
    const z = (ms: number) => config.getState(ms / config.duration).cameraPosition[2];
    const at = config.duration * 0.78;
    const span = config.duration - start;
    const oldQuadraticSpeed = 2 * (z(start) - z(config.duration)) * (at - start) / (span * span);
    const currentSpeed = (z(at - 1) - z(at + 1)) / 2;
    assert.ok(currentSpeed > oldQuadraticSpeed * 1.18);
    assert.ok(currentSpeed < oldQuadraticSpeed * 1.30);
  });
}

for (const leave of [false, true]) {
  test(`clocktower ${leave ? "Leave" : "Enter"} gains substantial forward speed after 84%`, () => {
    const config = getDoorEntranceAnimationConfig(getDoorEntrancePreset(leave
      ? "biohazard-1999-b03-clocktower-door-leave" : "biohazard-1999-b03-clocktower-door"));
    const z = (ms: number) => config.getState(ms / config.duration).cameraPosition[2];
    const speed = (progress: number) => {
      const ms = config.duration * progress;
      return (z(ms - 1) - z(ms + 1)) / 2;
    };
    const speeds = [0.84, 0.88, 0.92, 0.96, 0.99].map(speed);
    assert.ok(speeds.every((v, i) => i === 0 || v > speeds[i - 1]));
    assert.ok(speeds.at(-1)! > speeds[0] * 1.8);
  });
}
