import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { subsets } from './solution.js';

function normalize(sets) {
  return sets
    .map(s => s.slice().sort((a, b) => a - b))
    .sort((a, b) => {
      if (a.length !== b.length) return a.length - b.length;
      for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i];
      return 0;
    });
}

describe('subsets', () => {
  it('[1,2,3] -> 8 subsets', () => {
    const result = subsets([1, 2, 3]);
    assert.equal(result.length, 8);
  });

  it('[1,2,3] contains empty set', () => {
    const result = subsets([1, 2, 3]);
    assert.ok(result.some(s => s.length === 0));
  });

  it('[1,2,3] contains full set', () => {
    const result = normalize(subsets([1, 2, 3]));
    assert.ok(result.some(s => s.join(',') === '1,2,3'));
  });

  it('[] -> [[]]', () => {
    assert.deepEqual(subsets([]), [[]]);
  });

  it('[0] -> [[], [0]]', () => {
    assert.deepEqual(normalize(subsets([0])), [[], [0]]);
  });
});
