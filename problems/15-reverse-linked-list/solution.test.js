import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { reverseList } from './solution.js';
import { fromArray, toArray } from '../../utils/ListNode.js';

describe('reverseList', () => {
  it('[1,2,3,4,5] -> [5,4,3,2,1]', () => {
    assert.deepEqual(toArray(reverseList(fromArray([1, 2, 3, 4, 5]))), [5, 4, 3, 2, 1]);
  });

  it('[1,2] -> [2,1]', () => {
    assert.deepEqual(toArray(reverseList(fromArray([1, 2]))), [2, 1]);
  });

  it('null -> null', () => {
    assert.equal(reverseList(null), null);
  });

  it('single node -> same', () => {
    assert.deepEqual(toArray(reverseList(fromArray([1]))), [1]);
  });
});
