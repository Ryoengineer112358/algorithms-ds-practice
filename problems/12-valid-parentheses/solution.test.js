import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { isValid } from './solution.js';

describe('isValid (parentheses)', () => {
  it('"()" -> true', () => assert.equal(isValid('()'), true));
  it('"()[]{}" -> true', () => assert.equal(isValid('()[]{}'), true));
  it('"(]" -> false', () => assert.equal(isValid('(]'), false));
  it('"([)]" -> false', () => assert.equal(isValid('([)]'), false));
  it('"{[]}" -> true', () => assert.equal(isValid('{[]}'), true));
  it('empty string -> true', () => assert.equal(isValid(''), true));
  it('single open bracket -> false', () => assert.equal(isValid('('), false));
});
