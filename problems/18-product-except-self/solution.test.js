import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { productExceptSelf } from './solution.js';

describe('productExceptSelf', () => {
  it('[1,2,3,4] -> [24,12,8,6]', () => {
    assert.deepEqual(productExceptSelf([1, 2, 3, 4]), [24, 12, 8, 6]);
  });

  it('[2,3,4,5] -> [60,40,30,24]', () => {
    assert.deepEqual(productExceptSelf([2, 3, 4, 5]), [60, 40, 30, 24]);
  });

  it('with zero: [0,1,2,3] -> [6,0,0,0]', () => {
    assert.deepEqual(productExceptSelf([0, 1, 2, 3]), [6, 0, 0, 0]);
  });

  it('[1,1,1,1] -> [1,1,1,1]', () => {
    assert.deepEqual(productExceptSelf([1, 1, 1, 1]), [1, 1, 1, 1]);
  });
});
