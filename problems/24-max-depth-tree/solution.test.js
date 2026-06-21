import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { maxDepth } from './solution.js';
import { fromArray } from '../../utils/TreeNode.js';

describe('maxDepth', () => {
  it('[3,9,20,null,null,15,7] -> 3', () => {
    assert.equal(maxDepth(fromArray([3, 9, 20, null, null, 15, 7])), 3);
  });

  it('[1,null,2] -> 2', () => {
    assert.equal(maxDepth(fromArray([1, null, 2])), 2);
  });

  it('null -> 0', () => {
    assert.equal(maxDepth(null), 0);
  });

  it('single node -> 1', () => {
    assert.equal(maxDepth(fromArray([1])), 1);
  });

  it('balanced tree of depth 3', () => {
    assert.equal(maxDepth(fromArray([1, 2, 3, 4, 5, 6, 7])), 3);
  });
});
