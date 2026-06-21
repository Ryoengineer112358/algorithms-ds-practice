import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { isPalindrome } from './solution.js';

describe('isPalindrome', () => {
  it('classic sentence palindrome', () => {
    assert.equal(isPalindrome('A man, a plan, a canal: Panama'), true);
  });

  it('"race a car" -> false', () => {
    assert.equal(isPalindrome('race a car'), false);
  });

  it('space only -> true', () => {
    assert.equal(isPalindrome(' '), true);
  });

  it('empty string -> true', () => {
    assert.equal(isPalindrome(''), true);
  });

  it('case insensitive: "Aba" -> true', () => {
    assert.equal(isPalindrome('Aba'), true);
  });

  it('punctuation ignored: "Was it a car or a cat I saw?" -> true', () => {
    assert.equal(isPalindrome('Was it a car or a cat I saw?'), true);
  });
});
