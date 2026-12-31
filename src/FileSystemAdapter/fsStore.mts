import { pathToFileURL } from 'node:url';

import type { PathLike } from './FileSystemAdapter.js';

export interface Store<T> {
    get(file: PathLike): T | undefined;
    set(file: PathLike, data: T | undefined): void;
}

export function createStore<T>(): Store<T> {
    const store = new Map<string, T | undefined>();

    function get(file: PathLike) {
        const p = normalizePath(file).toString();
        return store.get(p);
    }

    function set(file: PathLike, data: T | undefined) {
        const p = normalizePath(file).href;
        if (typeof data === 'undefined') {
            store.delete(p);
            return;
        }
        store.set(p, data);
    }

    return { get, set };
}

export function normalizePath(pathLike: PathLike): URL {
    // A hash in a plain filesystem path belongs to the filename.
    if (typeof pathLike === 'string' && !/^(?:https?|file):\/\//i.test(pathLike)) return pathToFileURL(pathLike);

    const url = new URL(pathLike);
    url.hash = '';
    return url;
}
