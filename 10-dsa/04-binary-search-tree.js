class BSTNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BinarySearchTree {
  constructor() {
    this.root = null;
  }

  insert(value) {
    const node = new BSTNode(value);
    if (!this.root) { this.root = node; return this; }
    let cur = this.root;
    while (true) {
      if (value === cur.value) return this;
      if (value < cur.value) {
        if (!cur.left) { cur.left = node; return this; }
        cur = cur.left;
      } else {
        if (!cur.right) { cur.right = node; return this; }
        cur = cur.right;
      }
    }
  }

  contains(value) {
    let cur = this.root;
    while (cur) {
      if (value === cur.value) return true;
      cur = value < cur.value ? cur.left : cur.right;
    }
    return false;
  }

  inorder(node = this.root, out = []) {
    if (!node) return out;
    this.inorder(node.left, out);
    out.push(node.value);
    this.inorder(node.right, out);
    return out;
  }
}

module.exports = { BinarySearchTree, BSTNode };
