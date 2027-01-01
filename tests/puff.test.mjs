import assert from 'node:assert/strict';
import test from 'node:test';
import {
  MOMENT_LINES, PROJECT_LINES, PROJECT_STORIES, getPuffGreeting,
  parsePuffThought, puffDayPart, puffMemory,
} from '../src/components/puff-dialogue.js';
import { projects } from '../src/data/content.ts';

test('return greetings follow the local clock', () => {
  for (const hour of [0, 5, 12, 18, 22]) {
    const dayPart = puffDayPart(hour);
    const lines = getPuffGreeting({ returning: true, dayPart });
    assert.ok(lines.length);
    assert.equal(lines, MOMENT_LINES.return[dayPart]);
  }
});

test('a first hello has three distinct expressions and takes priority over a return', () => {
  const [intro] = getPuffGreeting({ first: true, returning: true, dayPart: 'night' });
  const moods = { relieved: {}, happy: {}, shy: {} };
  assert.deepEqual(parsePuffThought(intro, 'happy', moods), [
    ['relieved', 'Phew! Made it.'],
    ['happy', "Hi, I'm Puff!"],
    ['shy', 'Janvi lets me drive sometimes.'],
  ]);
});

test('each project has its own hover, visit, return, workflow and engineering lines', () => {
  for (const project of projects) {
    const slug = project.slug ?? project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const story = PROJECT_STORIES[slug];
    assert.ok(PROJECT_LINES[slug]?.length >= 2, slug);
    assert.ok(story?.workflow && story.engineering, slug);
    assert.deepEqual(getPuffGreeting({ project: story }), [story.hello]);
    assert.deepEqual(getPuffGreeting({ project: story, revisiting: true }), [story.again]);
  }
});

test('unfinished greetings are retried and older visit details expire', () => {
  const data = new Map();
  const storage = { getItem: key => data.get(key), setItem: (key, value) => data.set(key, value) };
  const memory = puffMemory(storage, 100);
  memory.projects.add('kissa');
  memory.medal = true;
  memory.save('/projects/kissa', 120);
  assert.equal(puffMemory(storage, 150).introduced, false);
  memory.finishIntroduction();
  const next = puffMemory(storage, 200);
  assert.ok(next.introduced && next.medal && next.projects.has('kissa'));
  next.save('/admin/notes', 230);
  assert.equal(puffMemory(storage, 240).previous.path, '/projects/kissa');
  const later = puffMemory(storage, 31 * 86400000);
  assert.ok(later.introduced && !later.medal && !later.projects.size);
  assert.equal(getPuffGreeting({ returning: true, daysAway: 4 }), MOMENT_LINES.longReturn);
});

test('Puff works when browser storage is blocked', () => {
  const blocked = () => { throw new Error('Unavailable'); };
  const memory = puffMemory({ getItem: blocked, setItem: blocked }, 100);
  memory.finishIntroduction();
  memory.save('/', 110);
  assert.equal(memory.introduced, true);
});
