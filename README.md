# algorithms-ds-practice

生 JS の文法 + データ構造・アルゴリズム・計算量の下限を、毎日少しずつ自力で解いて鍛えるための学習リポジトリ。
競技プログラミング向けではなく、**「なぜこの実装が速いのか」を言語化する力**を養うことが目的です。

## 学習ルール

1. **①まず動く解**（ブルートフォース）→ **②計算量を改善** → **③振り返り欄を口頭／文章で説明**
2. 詰まったら 20〜30 分で答えを見てよい。ただし翌日に白紙から再実装すること。
3. テストが全部赤からスタートするのが正しい初期状態。1 問ずつ緑にしていく。

## 実行方法

```bash
# 全テスト
node --test

# 個別（例）
node --test problems/03-two-sum

# ウォッチモード
npm run test:watch
```

## 計算量チートシート

| 操作 | 計算量 |
|------|--------|
| 配列のインデックスアクセス | O(1) |
| Map / Set の get・has・set・add | 平均 O(1) |
| Array.includes / indexOf | O(n) |
| Array.sort | O(n log n) |
| 二分探索 | O(log n) |
| 全部分集合の列挙 | O(2ⁿ) |

## 30 問一覧

| # | フォルダ | 関数 | 目標計算量 |
|---|---------|------|-----------|
| 01 | fizzbuzz | fizzBuzz(n) | O(n) |
| 02 | reverse-string | reverseString(s) | O(n) |
| 03 | two-sum | twoSum(nums, target) | O(n) |
| 04 | contains-duplicate | containsDuplicate(nums) | O(n) |
| 05 | valid-anagram | isAnagram(s, t) | O(n) |
| 06 | valid-palindrome | isPalindrome(s) | O(n) |
| 07 | best-time-stock | maxProfit(prices) | O(n) |
| 08 | max-subarray | maxSubArray(nums) | O(n) |
| 09 | move-zeroes | moveZeroes(nums) | O(n) |
| 10 | group-anagrams | groupAnagrams(strs) | O(n·k) |
| 11 | binary-search | binarySearch(nums, target) | O(log n) |
| 12 | valid-parentheses | isValid(s) | O(n) |
| 13 | min-stack | class MinStack | O(1)/op |
| 14 | merge-two-lists | mergeTwoLists(l1, l2) | O(n+m) |
| 15 | reverse-linked-list | reverseList(head) | O(n) |
| 16 | linked-list-cycle | hasCycle(head) | O(n) / O(1) space |
| 17 | longest-substring | lengthOfLongestSubstring(s) | O(n) |
| 18 | product-except-self | productExceptSelf(nums) | O(n) |
| 19 | top-k-frequent | topKFrequent(nums, k) | O(n) |
| 20 | merge-intervals | merge(intervals) | O(n log n) |
| 21 | fibonacci | fib(n) | O(n)（メモ化） |
| 22 | climbing-stairs | climbStairs(n) | O(n) |
| 23 | invert-tree | invertTree(root) | O(n) |
| 24 | max-depth-tree | maxDepth(root) | O(n) |
| 25 | same-tree | isSameTree(p, q) | O(n) |
| 26 | level-order | levelOrder(root) | O(n) |
| 27 | number-of-islands | numIslands(grid) | O(rows×cols) |
| 28 | search-rotated | search(nums, target) | O(log n) |
| 29 | subsets | subsets(nums) | O(2ⁿ) |
| 30 | merge-sort | mergeSort(arr) | O(n log n) |

## 進捗チェックリスト

- [ ] 01 FizzBuzz
- [ ] 02 Reverse String
- [ ] 03 Two Sum
- [ ] 04 Contains Duplicate
- [ ] 05 Valid Anagram
- [ ] 06 Valid Palindrome
- [ ] 07 Best Time to Buy and Sell Stock
- [ ] 08 Maximum Subarray
- [ ] 09 Move Zeroes
- [ ] 10 Group Anagrams
- [ ] 11 Binary Search
- [ ] 12 Valid Parentheses
- [ ] 13 Min Stack
- [ ] 14 Merge Two Sorted Lists
- [ ] 15 Reverse Linked List
- [ ] 16 Linked List Cycle
- [ ] 17 Longest Substring Without Repeating Characters
- [ ] 18 Product of Array Except Self
- [ ] 19 Top K Frequent Elements
- [ ] 20 Merge Intervals
- [ ] 21 Fibonacci Number
- [ ] 22 Climbing Stairs
- [ ] 23 Invert Binary Tree
- [ ] 24 Maximum Depth of Binary Tree
- [ ] 25 Same Tree
- [ ] 26 Binary Tree Level Order Traversal
- [ ] 27 Number of Islands
- [ ] 28 Search in Rotated Sorted Array
- [ ] 29 Subsets
- [ ] 30 Merge Sort
