// rope.js — Rope data structure for efficient string operations

const LEAF_MAX = 64;

class Leaf {
  constructor(text) { this.text = text; }
  get length() { return this.text.length; }
  charAt(i) { return this.text[i]; }
  substring(start, end) { return this.text.slice(start, end); }
  toString() { return this.text; }
}

class Branch {
  constructor(left, right) {
    this.left = left;
    this.right = right;
    this._length = left.length + right.length;
  }
  get length() { return this._length; }

  charAt(i) {
    if (i < this.left.length) return this.left.charAt(i);
    return this.right.charAt(i - this.left.length);
  }

  substring(start, end) {
    if (end <= this.left.length) return this.left.substring(start, end);
    if (start >= this.left.length) return this.right.substring(start - this.left.length, end - this.left.length);
    return this.left.substring(start, this.left.length) + this.right.substring(0, end - this.left.length);
  }

  toString() { return this.left.toString() + this.right.toString(); }
}

export class Rope {
  constructor(input = '') {
    if (typeof input === 'string') {
      this._root = input.length > 0 ? buildTree(input) : new Leaf('');
    } else {
      this._root = input; // Internal: pass node directly
    }
  }

  get length() { return this._root.length; }

  charAt(index) {
    if (index < 0 || index >= this.length) return undefined;
    return this._root.charAt(index);
  }

  substring(start, end = this.length) {
    start = Math.max(0, start);
    end = Math.min(this.length, end);
    if (start >= end) return '';
    return this._root.substring(start, end);
  }

  concat(other) {
    const otherRope = other instanceof Rope ? other : new Rope(other);
    if (this.length === 0) return otherRope;
    if (otherRope.length === 0) return this;
    return new Rope(new Branch(this._root, otherRope._root));
  }

  insert(index, text) {
    const left = this.substring(0, index);
    const right = this.substring(index);
    return new Rope(left).concat(new Rope(text)).concat(new Rope(right));
  }

  delete(start, end) {
    const left = this.substring(0, start);
    const right = this.substring(end);
    return new Rope(left).concat(new Rope(right));
  }

  indexOf(str) {
    return this.toString().indexOf(str);
  }

  split(index) {
    return [new Rope(this.substring(0, index)), new Rope(this.substring(index))];
  }

  toString() { return this._root.toString(); }

  [Symbol.iterator]() {
    const str = this.toString();
    let i = 0;
    return { next: () => i < str.length ? { value: str[i++], done: false } : { done: true } };
  }
}

function buildTree(text) {
  if (text.length <= LEAF_MAX) return new Leaf(text);
  const mid = Math.floor(text.length / 2);
  return new Branch(buildTree(text.slice(0, mid)), buildTree(text.slice(mid)));
}
