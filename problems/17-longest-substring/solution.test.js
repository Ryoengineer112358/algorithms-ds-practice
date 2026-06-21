import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { lengthOfLongestSubstring } from './solution.js';

describe('lengthOfLongestSubstring', () => {
  it('"abcabcbb" -> 3', () => {
    assert.equal(lengthOfLongestSubstring('abcabcbb'), 3);
  });

  it('"bbbbb" -> 1', () => {
    assert.equal(lengthOfLongestSubstring('bbbbb'), 1);
  });

  it('"pwwkew" -> 3', () => {
    assert.equal(lengthOfLongestSubstring('pwwkew'), 3);
  });

  it('empty string -> 0', () => {
    assert.equal(lengthOfLongestSubstring(''), 0);
  });

  it('single space -> 1', () => {
    assert.equal(lengthOfLongestSubstring(' '), 1);
  });

  it('all unique -> length of string', () => {
    assert.equal(lengthOfLongestSubstring('abcde'), 5);
  });
});
