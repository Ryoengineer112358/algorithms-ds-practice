import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { merge } from './solution.js';

describe('merge (intervals)', () => {
  it('standard overlapping', () => {
    assert.deepEqual(merge([[1, 3], [2, 6], [8, 10], [15, 18]]), [[1, 6], [8, 10], [15, 18]]);
  });

  it('touching intervals merge', () => {
    assert.deepEqual(merge([[1, 4], [4, 5]]), [[1, 5]]);
  });

  it('contained interval', () => {
    assert.deepEqual(merge([[1, 4], [2, 3]]), [[1, 4]]);
  });

  it('single interval', () => {
    assert.deepEqual(merge([[1, 2]]), [[1, 2]]);
  });

  it('non-overlapping sorted', () => {
    assert.deepEqual(merge([[1, 2], [3, 4], [5, 6]]), [[1, 2], [3, 4], [5, 6]]);
  });
});
