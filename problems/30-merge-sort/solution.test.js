import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { mergeSort } from './solution.js';

describe('mergeSort', () => {
  it('general case', () => {
    assert.deepEqual(mergeSort([38, 27, 43, 3, 9, 82, 10]), [3, 9, 10, 27, 38, 43, 82]);
  });

  it('empty array', () => {
    assert.deepEqual(mergeSort([]), []);
  });

  it('single element', () => {
    assert.deepEqual(mergeSort([1]), [1]);
  });

  it('already sorted', () => {
    assert.deepEqual(mergeSort([1, 2, 3, 4, 5]), [1, 2, 3, 4, 5]);
  });

  it('reverse sorted', () => {
    assert.deepEqual(mergeSort([5, 4, 3, 2, 1]), [1, 2, 3, 4, 5]);
  });

  it('with negatives', () => {
    assert.deepEqual(mergeSort([-3, 0, 5, -1]), [-3, -1, 0, 5]);
  });
});
