import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { isSameTree } from './solution.js';
import { fromArray } from '../../utils/TreeNode.js';

describe('isSameTree', () => {
  it('identical trees -> true', () => {
    assert.equal(isSameTree(fromArray([1, 2, 3]), fromArray([1, 2, 3])), true);
  });

  it('different structure -> false', () => {
    assert.equal(isSameTree(fromArray([1, 2]), fromArray([1, null, 2])), false);
  });

  it('different values -> false', () => {
    assert.equal(isSameTree(fromArray([1, 2, 1]), fromArray([1, 1, 2])), false);
  });

  it('both null -> true', () => {
    assert.equal(isSameTree(null, null), true);
  });

  it('one null -> false', () => {
    assert.equal(isSameTree(fromArray([1]), null), false);
  });
});
