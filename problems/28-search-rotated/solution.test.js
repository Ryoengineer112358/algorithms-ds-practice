import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { search } from './solution.js';

describe('search (rotated)', () => {
  it('[4,5,6,7,0,1,2] target=0 -> 4', () => {
    assert.equal(search([4, 5, 6, 7, 0, 1, 2], 0), 4);
  });

  it('[4,5,6,7,0,1,2] target=3 -> -1', () => {
    assert.equal(search([4, 5, 6, 7, 0, 1, 2], 3), -1);
  });

  it('[1] target=0 -> -1', () => {
    assert.equal(search([1], 0), -1);
  });

  it('[1] target=1 -> 0', () => {
    assert.equal(search([1], 1), 0);
  });

  it('[3,1] target=1 -> 1', () => {
    assert.equal(search([3, 1], 1), 1);
  });

  it('target at start after rotation', () => {
    assert.equal(search([6, 7, 0, 1, 2, 3, 4], 6), 0);
  });
});
