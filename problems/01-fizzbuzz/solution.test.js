import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { fizzBuzz } from './solution.js';

describe('fizzBuzz', () => {
  it('n=1 returns ["1"]', () => {
    assert.deepEqual(fizzBuzz(1), ['1']);
  });

  it('n=3 last element is Fizz', () => {
    const r = fizzBuzz(3);
    assert.equal(r[2], 'Fizz');
    assert.equal(r[0], '1');
  });

  it('n=5 has Buzz at index 4', () => {
    const r = fizzBuzz(5);
    assert.equal(r[4], 'Buzz');
  });

  it('n=15 has FizzBuzz at last index', () => {
    const r = fizzBuzz(15);
    assert.equal(r[14], 'FizzBuzz');
    assert.equal(r[2], 'Fizz');
    assert.equal(r[4], 'Buzz');
  });

  it('returns array of length n', () => {
    assert.equal(fizzBuzz(10).length, 10);
  });
});
