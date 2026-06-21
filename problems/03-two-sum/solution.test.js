import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { twoSum } from './solution.js';

describe('twoSum', () => {
  it('basic: [2,7,11,15] target=9 -> [0,1]', () => {
    assert.deepEqual(twoSum([2, 7, 11, 15], 9).sort((a, b) => a - b), [0, 1]);
  });

  it('non-adjacent pair: [3,2,4] target=6 -> [1,2]', () => {
    assert.deepEqual(twoSum([3, 2, 4], 6).sort((a, b) => a - b), [1, 2]);
  });

  it('duplicate values: [3,3] target=6 -> [0,1]', () => {
    assert.deepEqual(twoSum([3, 3], 6).sort((a, b) => a - b), [0, 1]);
  });

  it('negative numbers: [-1,-2,-3,-4,-5] target=-8 -> [2,4]', () => {
    assert.deepEqual(twoSum([-1, -2, -3, -4, -5], -8).sort((a, b) => a - b), [2, 4]);
  });

  it('larger array finds correct pair', () => {
    const result = twoSum([1, 5, 3, 2, 8], 10).sort((a, b) => a - b);
    assert.deepEqual(result, [1, 4]); // 5 + 8 = 10
  });
});
