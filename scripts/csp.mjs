// Next.js writes inline <script> blocks into each page. Instead of allowing
// 'unsafe-inline', list the hash of each one in that page's CSP.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const pages = readdirSync('out', { recursive: true }).filter(f => f.endsWith('.html'));
for (const file of pages) {
  const path = join('out', file);
  const html = readFileSync(path, 'utf8');
  const hashes = [...html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)]
    .map(m => `'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`);
  const csp = [
    "default-src 'self'",
    `script-src 'self' ${[...new Set(hashes)].join(' ')}`,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data:",
    "media-src 'self' blob: https://translate.google.com", // বাংলা/English audio reader
    "connect-src 'self' https://alatbwgudcdzoboutbqy.supabase.co https://api.dictionaryapi.dev https://api.datamuse.com https://translate.googleapis.com https://generativelanguage.googleapis.com",
    "manifest-src 'self'", "worker-src 'self'", "frame-src 'none'", "child-src 'self'",
    "object-src 'none'", "base-uri 'self'", "form-action 'self'",
  ].join('; ');
  writeFileSync(path, html.replace('<head>', () => `<head><meta http-equiv="Content-Security-Policy" content="${csp}">`));
}
console.log(`CSP added to ${pages.length} pages`);

// The service worker has to cache what this build produced, or a first-time
// visitor who goes offline gets a page without Next's files.
const assets = readdirSync(join('out', '_next', 'static'), { recursive: true })
  .filter(f => /\.(js|css)$/.test(f))
  .map(f => `./_next/static/${f.replaceAll('\\', '/')}`)
  .sort();
// Today's editorials, so the news pages also open offline after one visit
const { today } = JSON.parse(readFileSync(join('out', 'data', 'manifest.json'), 'utf8'));
assets.push(`./data/archive/${today}.json`);
// every page, so a reload on any of them works offline
assets.push(...pages.map(p => p.replaceAll('\\', '/')).filter(p => /^[a-z-]+\/index\.html$/.test(p)).map(p => `./${p.slice(0, -10)}`));
const swPath = join('out', 'sw.js');
const build = createHash('sha256').update(assets.join()).digest('hex').slice(0, 8);
const sw = readFileSync(swPath, 'utf8')
  .replace(/(CACHE_NAME = '[^']+)'/, `$1-${build}'`)
  .replace('const CORE_SHELL = [', () => `const CORE_SHELL = [\n${assets.map(a => `  '${a}',`).join('\n')}`);
writeFileSync(swPath, sw);
console.log(`Service worker precaches ${assets.length} build files`);
