import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { hasCycle } from './solution.js';
import { ListNode, fromArray } from '../../utils/ListNode.js';

describe('hasCycle', () => {
  it('cycle at pos=1', () => {
    const head = new ListNode(3);
    const n2 = new ListNode(2);
    const n3 = new ListNode(0);
    const n4 = new ListNode(-4);
    head.next = n2; n2.next = n3; n3.next = n4; n4.next = n2;
    assert.equal(hasCycle(head), true);
  });

  it('cycle at pos=0', () => {
    const n1 = new ListNode(1);
    const n2 = new ListNode(2);
    n1.next = n2; n2.next = n1;
    assert.equal(hasCycle(n1), true);
  });

  it('no cycle', () => {
    assert.equal(hasCycle(fromArray([1, 2, 3])), false);
  });

  it('null -> false', () => {
    assert.equal(hasCycle(null), false);
  });

  it('single node no self-loop -> false', () => {
    assert.equal(hasCycle(new ListNode(1)), false);
  });
});
