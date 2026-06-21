import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { moveZeroes } from './solution.js';

describe('moveZeroes', () => {
  it('moves zeroes to end, preserves order', () => {
    const nums = [0, 1, 0, 3, 12];
    moveZeroes(nums);
    assert.deepEqual(nums, [1, 3, 12, 0, 0]);
  });

  it('no zeroes -> unchanged', () => {
    const nums = [1, 2, 3];
    moveZeroes(nums);
    assert.deepEqual(nums, [1, 2, 3]);
  });

  it('all zeroes -> all zeroes', () => {
    const nums = [0, 0, 0];
    moveZeroes(nums);
    assert.deepEqual(nums, [0, 0, 0]);
  });

  it('single zero', () => {
    const nums = [0];
    moveZeroes(nums);
    assert.deepEqual(nums, [0]);
  });

  it('leading zero', () => {
    const nums = [0, 0, 1];
    moveZeroes(nums);
    assert.deepEqual(nums, [1, 0, 0]);
  });
});
