import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { groupAnagrams } from './solution.js';

function sortGroups(groups) {
  return groups
    .map(g => g.slice().sort())
    .sort((a, b) => a[0].localeCompare(b[0]));
}

describe('groupAnagrams', () => {
  it('groups 3 anagram families', () => {
    const result = groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat']);
    assert.equal(result.length, 3);
    const sorted = sortGroups(result);
    assert.deepEqual(sorted[0], ['ate', 'eat', 'tea']);
    assert.deepEqual(sorted[1], ['bat']);
    assert.deepEqual(sorted[2], ['nat', 'tan']);
  });

  it('single empty string', () => {
    assert.deepEqual(groupAnagrams(['']), [['']]);
  });

  it('single string', () => {
    assert.deepEqual(groupAnagrams(['a']), [['a']]);
  });

  it('all in one group', () => {
    const result = groupAnagrams(['hman', 'mahn', 'nahm']);
    assert.equal(result.length, 1);
    assert.equal(result[0].length, 3);
  });
});
