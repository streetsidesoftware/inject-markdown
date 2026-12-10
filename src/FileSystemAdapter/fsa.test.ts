import { afterEach, describe, expect, test, vi } from 'vitest';

import { pathToUrl } from '../util/url_helper.js';
import * as fsa from './fsa.js';

describe('fsa', () => {
    test.each`
        file
        ${import.meta.url}
        ${'README.md'}
        ${'README.md#Amsterdam'}
        ${'https://raw.githubusercontent.com/streetsidesoftware/inject-markdown/df4cdb07d70f6d9247ea14a3ea4fa7b4512d329f/README.md'}
    `('readFile $file.toString()', async ({ file }) => {
        const fa = fsa.nodeFsa();
        const url = pathToUrl(file);
        await expect(fa.readFile(url, 'utf8')).resolves.toBeDefined();
    });

    test.each`
        file
        ${'https://raw.githubusercontent.com/streetsidesoftware/inject-markdown/df4cdb07d70f6d9247ea14a3ea4fa7b4512d329f/README.md#L5-L10'}
        ${'https://raw.githubusercontent.com/streetsidesoftware/inject-markdown/d7de2f5fe5f894df712c71d05eb3450ead944e73/src/app.mts#L22-L25'}
    `('readFile $file.toString()', async ({ file }) => {
        const fa = fsa.nodeFsa();
        const url = pathToUrl(file);
        await expect(fa.readFile(url, 'utf8')).resolves.toMatchSnapshot();
    });

    describe('remote status', () => {
        afterEach(() => {
            vi.unstubAllGlobals();
        });

        test.each`
            status | statusText
            ${404} | ${'Not Found'}
            ${500} | ${'Internal Server Error'}
            ${404} | ${''}
        `('rejects a $status "$statusText" response', async ({ status, statusText }) => {
            const fetch = vi.fn(async () => new Response(`${status}: ${statusText}`, { status, statusText }));
            vi.stubGlobal('fetch', fetch);
            const fa = fsa.nodeFsa();
            const url = new URL('https://github.com/streetsidesoftware/inject-markdown/blob/main/missing.md');
            await expect(fa.readFile(url, 'utf8')).rejects.toThrow(
                new Error(
                    `Failed to fetch "https://raw.githubusercontent.com/streetsidesoftware/inject-markdown/main/missing.md": ${status} ${statusText}`.trimEnd(),
                ),
            );
        });

        test('returns the body of a 2xx response', async () => {
            vi.stubGlobal(
                'fetch',
                vi.fn(async () => new Response('# Hello', { status: 200 })),
            );
            const fa = fsa.nodeFsa();
            await expect(fa.readFile(new URL('https://example.com/hello.md'), 'utf8')).resolves.toBe('# Hello');
        });
    });
});
