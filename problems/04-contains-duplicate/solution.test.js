import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { containsDuplicate } from './solution.js';

describe('containsDuplicate', () => {
  it('has duplicate -> true', () => {
    assert.equal(containsDuplicate([1, 2, 3, 1]), true);
  });

  it('all unique -> false', () => {
    assert.equal(containsDuplicate([1, 2, 3, 4]), false);
  });

  it('single element -> false', () => {
    assert.equal(containsDuplicate([1]), false);
  });

  it('two identical elements -> true', () => {
    assert.equal(containsDuplicate([1, 1]), true);
  });

  it('mixed duplicates', () => {
    assert.equal(containsDuplicate([1, 1, 1, 3, 3, 4, 3, 2, 4, 2]), true);
  });
});
