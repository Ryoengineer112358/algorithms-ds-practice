import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { levelOrder } from './solution.js';
import { fromArray } from '../../utils/TreeNode.js';

describe('levelOrder', () => {
  it('3-level tree', () => {
    assert.deepEqual(levelOrder(fromArray([3, 9, 20, null, null, 15, 7])), [[3], [9, 20], [15, 7]]);
  });

  it('single node', () => {
    assert.deepEqual(levelOrder(fromArray([1])), [[1]]);
  });

  it('null -> []', () => {
    assert.deepEqual(levelOrder(null), []);
  });

  it('2-level balanced', () => {
    assert.deepEqual(levelOrder(fromArray([1, 2, 3])), [[1], [2, 3]]);
  });

  it('left-skewed tree', () => {
    assert.deepEqual(levelOrder(fromArray([1, 2, null, 3])), [[1], [2], [3]]);
  });
});
