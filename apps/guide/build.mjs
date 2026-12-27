import assert from 'node:assert/strict';
import { access, cp, readFile, rm } from 'node:fs/promises';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('.', import.meta.url)));
const html = await readFile('public/index.html', 'utf8');
for (const [, ref] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (ref.startsWith('#'))
        assert(html.includes('id="' + ref.slice(1) + '"'), ref);
    else if (!ref.startsWith('https://')) await access('public/' + ref);
}
for (const [, id] of html.matchAll(/aria-controls="([^"]+)"/g))
    assert(html.includes('id="' + id + '"'), id);
const cloudflare = process.argv.includes('--cloudflare');
const output = cloudflare
    ? '.output/cloudflare/typesense-dashboard'
    : '.output';
if (cloudflare)
    await rm('.output/cloudflare', { recursive: true, force: true });
await cp('public', output, { recursive: true });
