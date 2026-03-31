import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { Rope } from '../src/index.js';

describe('Creation', () => {
  it('should create from string', () => {
    const r = new Rope('hello');
    assert.equal(r.toString(), 'hello');
    assert.equal(r.length, 5);
  });
  it('should create empty', () => {
    const r = new Rope();
    assert.equal(r.length, 0);
  });
  it('should handle long strings', () => {
    const text = 'a'.repeat(1000);
    const r = new Rope(text);
    assert.equal(r.length, 1000);
    assert.equal(r.toString(), text);
  });
});

describe('charAt', () => {
  it('should access characters', () => {
    const r = new Rope('hello world');
    assert.equal(r.charAt(0), 'h');
    assert.equal(r.charAt(6), 'w');
    assert.equal(r.charAt(10), 'd');
  });
  it('should return undefined out of bounds', () => {
    assert.equal(new Rope('hi').charAt(5), undefined);
  });
});

describe('substring', () => {
  it('should extract substring', () => {
    const r = new Rope('hello world');
    assert.equal(r.substring(6, 11), 'world');
  });
  it('should handle boundaries', () => {
    const r = new Rope('abc');
    assert.equal(r.substring(0, 3), 'abc');
    assert.equal(r.substring(0), 'abc');
  });
});

describe('concat', () => {
  it('should concatenate ropes', () => {
    const a = new Rope('hello');
    const b = new Rope(' world');
    assert.equal(a.concat(b).toString(), 'hello world');
  });
  it('should concat with string', () => {
    assert.equal(new Rope('hello').concat(' world').toString(), 'hello world');
  });
  it('should handle many concats', () => {
    let r = new Rope();
    for (let i = 0; i < 100; i++) r = r.concat('x');
    assert.equal(r.length, 100);
  });
});

describe('insert', () => {
  it('should insert in middle', () => {
    const r = new Rope('helloworld');
    assert.equal(r.insert(5, ' ').toString(), 'hello world');
  });
  it('should insert at start', () => {
    assert.equal(new Rope('world').insert(0, 'hello ').toString(), 'hello world');
  });
});

describe('delete', () => {
  it('should delete range', () => {
    const r = new Rope('hello world');
    assert.equal(r.delete(5, 6).toString(), 'helloworld');
  });
  it('should delete from start', () => {
    assert.equal(new Rope('hello').delete(0, 2).toString(), 'llo');
  });
});

describe('split', () => {
  it('should split at index', () => {
    const [left, right] = new Rope('hello world').split(5);
    assert.equal(left.toString(), 'hello');
    assert.equal(right.toString(), ' world');
  });
});

describe('indexOf', () => {
  it('should find substring', () => {
    assert.equal(new Rope('hello world').indexOf('world'), 6);
    assert.equal(new Rope('hello').indexOf('xyz'), -1);
  });
});

describe('Iterator', () => {
  it('should iterate characters', () => {
    assert.deepEqual([...new Rope('abc')], ['a', 'b', 'c']);
  });
});
