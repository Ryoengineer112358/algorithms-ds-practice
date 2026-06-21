import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { MinStack } from './solution.js';

describe('MinStack', () => {
  it('basic push/pop/top/getMin', () => {
    const stack = new MinStack();
    stack.push(-2);
    stack.push(0);
    stack.push(-3);
    assert.equal(stack.getMin(), -3);
    stack.pop();
    assert.equal(stack.top(), 0);
    assert.equal(stack.getMin(), -2);
  });

  it('getMin after popping minimum', () => {
    const stack = new MinStack();
    stack.push(1);
    stack.push(2);
    assert.equal(stack.getMin(), 1);
    stack.pop();
    assert.equal(stack.getMin(), 1);
  });

  it('single element', () => {
    const stack = new MinStack();
    stack.push(0);
    assert.equal(stack.top(), 0);
    assert.equal(stack.getMin(), 0);
  });

  it('minimum updates correctly as stack grows', () => {
    const stack = new MinStack();
    stack.push(5);
    stack.push(3);
    stack.push(7);
    stack.push(1);
    assert.equal(stack.getMin(), 1);
    stack.pop(); // remove 1
    assert.equal(stack.getMin(), 3);
  });
});
