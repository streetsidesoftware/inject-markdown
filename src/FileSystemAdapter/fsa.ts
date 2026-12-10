import * as fs from 'fs/promises';
import { pathToFileURL } from 'url';

import { isURL } from '../util/url_helper.js';
import type { BufferEncoding, FileSystemAdapter, PathLike } from './FileSystemAdapter.js';

export function nodeFsa(): FileSystemAdapter {
    const fsa: FileSystemAdapter = {
        readFile,
        mkdir: fs.mkdir,
        writeFile: fs.writeFile,
        realpath: fs.realpath,
    };

    return fsa;
}

async function readFile(file: PathLike, encoding: BufferEncoding): Promise<string> {
    file = isURL(file) ? file : pathToFileURL(file);
    if (file.protocol === 'file:') {
        return await fs.readFile(file, encoding);
    }
    return await fetchUrl(file);
}

/**
 * @throws on a non-2xx response, so an error page is never returned as the file's content.
 */
async function fetchUrl(url: URL): Promise<string> {
    const href = mapUrl(url);
    const response = await fetch(href);
    if (!response.ok) {
        throw new Error(`Failed to fetch "${href}": ${response.status} ${response.statusText}`.trimEnd());
    }
    return await response.text();
}

function mapUrl(url: URL): string {
    let href = url.href;

    // Remap GitHub blobs
    href = href.replace(/^https?:\/\/github.com\/([^/]+\/[^/]+)\/blob\//, 'https://raw.githubusercontent.com/$1/');

    return href;
}
