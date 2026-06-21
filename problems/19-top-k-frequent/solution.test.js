import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { topKFrequent } from './solution.js';

describe('topKFrequent', () => {
  it('k=2 from [1,1,1,2,2,3]', () => {
    const result = topKFrequent([1, 1, 1, 2, 2, 3], 2).sort((a, b) => a - b);
    assert.deepEqual(result, [1, 2]);
  });

  it('k=1 single element', () => {
    assert.deepEqual(topKFrequent([1], 1), [1]);
  });

  it('k=2 returns top 2', () => {
    const result = topKFrequent([1, 2, 2, 3, 3, 3], 2).sort((a, b) => a - b);
    assert.deepEqual(result, [2, 3]);
  });

  it('k=1 returns most frequent', () => {
    const result = topKFrequent([4, 1, 4, 1, 4, 2], 1);
    assert.deepEqual(result, [4]);
  });
});
