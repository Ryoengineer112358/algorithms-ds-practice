import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { climbStairs } from './solution.js';

describe('climbStairs', () => {
  it('n=1 -> 1', () => assert.equal(climbStairs(1), 1));
  it('n=2 -> 2', () => assert.equal(climbStairs(2), 2));
  it('n=3 -> 3', () => assert.equal(climbStairs(3), 3));
  it('n=4 -> 5', () => assert.equal(climbStairs(4), 5));
  it('n=5 -> 8', () => assert.equal(climbStairs(5), 8));
  it('n=10 -> 89', () => assert.equal(climbStairs(10), 89));
});
