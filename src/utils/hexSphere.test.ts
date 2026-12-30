import test from 'node:test';
import assert from 'node:assert/strict';
import { generateHexSphereCells, sampleMetallicGold } from './hexSphere';

test('generates unique, bounded spherical honeycomb cells with valid shading', () => {
  const cells = generateHexSphereCells(240, 240, 21.8, 184);
  assert.ok(cells.length >= 60 && cells.length <= 120, `expected balanced cluster, got ${cells.length}`);

  const ids = new Set<string>();
  for (const cell of cells) {
    assert.ok(!ids.has(cell.id), `duplicate cell id ${cell.id}`);
    ids.add(cell.id);
    assert.ok(cell.shade >= 0 && cell.shade <= 1, `shade out of bounds: ${cell.shade}`);
    assert.ok(cell.distNorm >= 0 && cell.distNorm <= 1, `distNorm out of bounds: ${cell.distNorm}`);
    assert.equal(cell.points.split(' ').length, 6, 'each hex polygon must have 6 vertices');
    assert.match(cell.fill, /^rgb\(\d+, \d+, \d+\)$/);
  }
});

test('metallic gold gradient clamps safely and brightens from obsidian to gold', () => {
  const low = sampleMetallicGold(-0.5);
  const high = sampleMetallicGold(1.5);
  assert.equal(low, 'rgb(16, 13, 10)');
  assert.equal(high, 'rgb(248, 224, 124)');
});
