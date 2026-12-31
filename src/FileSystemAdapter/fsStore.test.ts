import { describe, expect, test } from 'vitest';

import { createStore, normalizePath } from './fsStore.mjs';

describe('utils', () => {
    test('remote line ranges share the resource but keep the original URL intact', () => {
        const store = createStore<string>();
        const source = 'https://example.com/code.ts?rev=1';
        const first = new URL(source + '#L1-L5');

        store.set(first, 'file contents');
        expect(store.get(source + '#L15-L19')).toBe('file contents');
        expect(store.get(source)).toBe('file contents');
        expect(store.get('https://example.com/code.ts?rev=2')).toBeUndefined();
        expect(first.hash).toBe('#L1-L5');

        store.set(source, undefined);
        expect(store.get(first)).toBeUndefined();
    });

    test('remote keys preserve the URL and an encoded hash in the path', () => {
        const source = 'https://example.com/section%23one.md';
        expect(normalizePath(source + '#heading').href).toBe(source);
    });

    test('a hash in a local filename is part of the key', () => {
        const store = createStore<string>();
        store.set('section#one.md', 'first');
        expect(store.get('section#one.md')).toBe('first');
        expect(store.get('section')).toBeUndefined();
    });

    test('createStore', async () => {
        const store = createStore<string>();

        store.set('.', 'hello');
        expect(store.get('.')).toBe('hello');

        store.set('.', 'world');
        expect(store.get('.')).toBe('world');

        store.set('./file.txt', 'content');
        expect(store.get('.')).toBe('world');
        expect(store.get('./file.txt')).toBe('content');

        store.set('.', undefined);
        expect(store.get('.')).toBe(undefined);
    });
});
