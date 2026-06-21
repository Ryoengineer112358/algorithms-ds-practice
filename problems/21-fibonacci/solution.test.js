import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { fib } from './solution.js';

describe('fib', () => {
  it('F(0) = 0', () => assert.equal(fib(0), 0));
  it('F(1) = 1', () => assert.equal(fib(1), 1));
  it('F(2) = 1', () => assert.equal(fib(2), 1));
  it('F(5) = 5', () => assert.equal(fib(5), 5));
  it('F(10) = 55', () => assert.equal(fib(10), 55));
  it('F(20) = 6765', () => assert.equal(fib(20), 6765));
});
