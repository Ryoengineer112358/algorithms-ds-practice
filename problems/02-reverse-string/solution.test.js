import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { reverseString } from './solution.js';

describe('reverseString', () => {
  it('"hello" -> "olleh"', () => {
    assert.equal(reverseString('hello'), 'olleh');
  });

  it('preserves case order reversal', () => {
    assert.equal(reverseString('Hannah'), 'hannaH');
  });

  it('empty string -> empty string', () => {
    assert.equal(reverseString(''), '');
  });

  it('single char -> same char', () => {
    assert.equal(reverseString('a'), 'a');
  });

  it('palindrome unchanged', () => {
    assert.equal(reverseString('racecar'), 'racecar');
  });
});
