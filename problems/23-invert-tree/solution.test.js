import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { invertTree } from './solution.js';
import { fromArray, toArray } from '../../utils/TreeNode.js';

describe('invertTree', () => {
  it('[4,2,7,1,3,6,9] -> [4,7,2,9,6,3,1]', () => {
    assert.deepEqual(toArray(invertTree(fromArray([4, 2, 7, 1, 3, 6, 9]))), [4, 7, 2, 9, 6, 3, 1]);
  });

  it('[2,1,3] -> [2,3,1]', () => {
    assert.deepEqual(toArray(invertTree(fromArray([2, 1, 3]))), [2, 3, 1]);
  });

  it('null -> null', () => {
    assert.equal(invertTree(null), null);
  });

  it('single node -> same', () => {
    assert.deepEqual(toArray(invertTree(fromArray([1]))), [1]);
  });
});
