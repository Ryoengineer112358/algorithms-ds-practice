import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { mergeTwoLists } from './solution.js';
import { fromArray, toArray } from '../../utils/ListNode.js';

describe('mergeTwoLists', () => {
  it('[1,2,4] + [1,3,4] -> [1,1,2,3,4,4]', () => {
    assert.deepEqual(toArray(mergeTwoLists(fromArray([1, 2, 4]), fromArray([1, 3, 4]))), [1, 1, 2, 3, 4, 4]);
  });

  it('both empty -> null', () => {
    assert.equal(mergeTwoLists(null, null), null);
  });

  it('one empty: [] + [0] -> [0]', () => {
    assert.deepEqual(toArray(mergeTwoLists(null, fromArray([0]))), [0]);
  });

  it('interleaved: [1,3,5] + [2,4,6] -> [1,2,3,4,5,6]', () => {
    assert.deepEqual(toArray(mergeTwoLists(fromArray([1, 3, 5]), fromArray([2, 4, 6]))), [1, 2, 3, 4, 5, 6]);
  });
});
