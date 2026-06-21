import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { binarySearch } from './solution.js';

describe('binarySearch', () => {
  const nums = [-1, 0, 3, 5, 9, 12];

  it('finds middle element', () => {
    assert.equal(binarySearch(nums, 9), 4);
  });

  it('not found -> -1', () => {
    assert.equal(binarySearch(nums, 2), -1);
  });

  it('finds first element', () => {
    assert.equal(binarySearch(nums, -1), 0);
  });

  it('finds last element', () => {
    assert.equal(binarySearch(nums, 12), 5);
  });

  it('single element found', () => {
    assert.equal(binarySearch([5], 5), 0);
  });

  it('single element not found', () => {
    assert.equal(binarySearch([5], -5), -1);
  });
});
