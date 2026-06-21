import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { numIslands } from './solution.js';

describe('numIslands', () => {
  it('one large island', () => {
    const grid = [
      ['1','1','1','1','0'],
      ['1','1','0','1','0'],
      ['1','1','0','0','0'],
      ['0','0','0','0','0'],
    ];
    assert.equal(numIslands(grid), 1);
  });

  it('three islands', () => {
    const grid = [
      ['1','1','0','0','0'],
      ['1','1','0','0','0'],
      ['0','0','1','0','0'],
      ['0','0','0','1','1'],
    ];
    assert.equal(numIslands(grid), 3);
  });

  it('all water -> 0', () => {
    assert.equal(numIslands([['0','0'],['0','0']]), 0);
  });

  it('single land cell -> 1', () => {
    assert.equal(numIslands([['1']]), 1);
  });

  it('empty grid -> 0', () => {
    assert.equal(numIslands([]), 0);
  });
});
