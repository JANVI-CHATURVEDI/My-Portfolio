import assert from 'node:assert/strict';
import test from 'node:test';
import { charm, duration, phonePose, pose, pull } from '../src/components/zipper.js';

test('phone zipper keeps its pull on screen and reveals more content as it moves down', () => {
  let previous = 0;
  for (let i = 0; i <= 100; i++) {
    const { center, depth } = phonePose(i / 100);
    assert.ok(center >= .05 && center <= .95);
    const visible = Math.max(0, center - depth);
    assert.ok(visible >= previous);
    previous = visible;
  }
  assert.ok(previous >= .9);
  assert.equal(phonePose(1).tuck, 1);
  assert.equal(phonePose(0).tuck, 0);
});

test('zipper catches briefly before the final pull clears the viewport', () => {
  assert.ok(pull(.85) > pull(1.14));
  assert.ok(pull(1.74) > pull(.85));
  assert.equal(pose(1, 1280, 800).snag, 1);
  assert.equal(charm(1, 1280, 800).mood, 'surprised');
  assert.ok(pose(2.36, 1280, 800).y > 800);
});

test('Puff stays on the ring until release and hands off without jumping', () => {
  for (const [width, height] of [[320, 568], [390, 844], [844, 390], [1440, 900]]) {
    for (let t = 0; t < 1.74; t += 1 / 60) {
      const puff = charm(t, width, height);
      const slider = pose(t, width, height);
      assert.equal(puff.progress, 0);
      const distance = Math.hypot(puff.x - slider.x, puff.y - slider.y);
      assert.ok(Math.abs(distance - 148 * slider.size) < .001);
      assert.ok(puff.y + 66 * puff.scale < height);
    }
    const released = charm(1.74, width, height);
    let previous = 0;
    for (let t = 1.74; t <= duration; t += 1 / 60) {
      const puff = charm(t, width, height);
      assert.equal(puff.x, released.x);
      assert.equal(puff.y, released.y);
      assert.ok(puff.progress >= previous && puff.progress <= 1);
      previous = puff.progress;
    }
    assert.equal(previous, 1);
  }
});
