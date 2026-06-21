import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { maxProfit } from './solution.js';

describe('maxProfit', () => {
  it('[7,1,5,3,6,4] -> 5', () => {
    assert.equal(maxProfit([7, 1, 5, 3, 6, 4]), 5);
  });

  it('descending prices -> 0', () => {
    assert.equal(maxProfit([7, 6, 4, 3, 1]), 0);
  });

  it('single price -> 0', () => {
    assert.equal(maxProfit([1]), 0);
  });

  it('[1,2] -> 1', () => {
    assert.equal(maxProfit([1, 2]), 1);
  });

  it('profit at end: [2,4,1,7] -> 6', () => {
    assert.equal(maxProfit([2, 4, 1, 7]), 6);
  });
});
