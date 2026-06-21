export class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

/** BFS level-order 配列（null は欠損ノード）からツリーを構築 */
export function fromArray(arr) {
  if (!arr || arr.length === 0 || arr[0] == null) return null;
  const root = new TreeNode(arr[0]);
  const queue = [root];
  let i = 1;
  while (queue.length > 0 && i < arr.length) {
    const node = queue.shift();
    if (arr[i] != null) { node.left = new TreeNode(arr[i]); queue.push(node.left); }
    i++;
    if (i < arr.length && arr[i] != null) { node.right = new TreeNode(arr[i]); queue.push(node.right); }
    i++;
  }
  return root;
}

/** ツリーを BFS level-order 配列に変換（末尾の null は除去） */
export function toArray(root) {
  if (!root) return [];
  const result = [];
  const queue = [root];
  while (queue.length > 0) {
    const node = queue.shift();
    if (node == null) { result.push(null); }
    else { result.push(node.val); queue.push(node.left); queue.push(node.right); }
  }
  while (result.length > 0 && result[result.length - 1] == null) result.pop();
  return result;
}
