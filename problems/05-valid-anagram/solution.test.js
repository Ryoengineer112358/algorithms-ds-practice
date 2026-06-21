import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { isAnagram } from './solution.js';

describe('isAnagram', () => {
  it('"anagram" / "nagaram" -> true', () => {
    assert.equal(isAnagram('anagram', 'nagaram'), true);
  });

  it('"rat" / "car" -> false', () => {
    assert.equal(isAnagram('rat', 'car'), false);
  });

  it('same string -> true', () => {
    assert.equal(isAnagram('a', 'a'), true);
  });

  it('different lengths -> false', () => {
    assert.equal(isAnagram('ab', 'abc'), false);
  });

  it('"listen" / "silent" -> true', () => {
    assert.equal(isAnagram('listen', 'silent'), true);
  });

  it('repeated chars count matters', () => {
    assert.equal(isAnagram('aa', 'a'), false);
  });
});
