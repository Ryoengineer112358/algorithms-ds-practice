import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { maxSubArray } from './solution.js';

describe('maxSubArray', () => {
  it('mixed positive and negative', () => {
    assert.equal(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6);
  });

  it('single element', () => {
    assert.equal(maxSubArray([1]), 1);
  });

  it('all positive', () => {
    assert.equal(maxSubArray([5, 4, -1, 7, 8]), 23);
  });

  it('all negative -> least negative', () => {
    assert.equal(maxSubArray([-1, -2, -3]), -1);
  });

  it('single negative', () => {
    assert.equal(maxSubArray([-5]), -5);
  });
});
