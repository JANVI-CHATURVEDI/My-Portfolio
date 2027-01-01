import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import test from 'node:test';
import { projects } from '../src/data/content.ts';
import { projectDetails } from '../src/data/projectDetails.ts';

test('each portfolio project has one complete case study and matching local media', () => {
  const ids = projects.map(({ id }) => String(id)).sort();
  assert.deepEqual(Object.keys(projectDetails).sort(), ids);

  for (const { id, name, image, demo, github } of projects) {
    const study = projectDetails[id];
    assert.ok(github && study.headline && study.previewAlt, name);
    assert.ok(study.features.length && study.steps.length && study.stack.length, name);
    assert.ok(study.decisions.length && study.evidence, name);

    for (const asset of [image, demo?.src].filter(Boolean)) {
      assert.ok(existsSync(new URL(`../public${asset}`, import.meta.url)), asset);
    }
    for (const point of [study.evidence, ...study.decisions]) {
      assert.match(point.path, /^[\w./-]+(?:#L\d+)?$/, name);
      assert.ok(point.title && point.body, name);
    }
  }
});
