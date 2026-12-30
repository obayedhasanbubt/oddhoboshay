// The app screen. The markup and the scripts in /public are the existing
// application, served by Next.js. Views will move into React components one by one.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import scripts from './scripts.json';
import { esc } from './_seo/html';
import { faqHtml, prefill } from './_seo/prefill';
import { VIEWS, viewMeta } from './_seo/views';

const readMarkup = () => readFileSync(join(process.cwd(), 'app', 'app-markup.html'), 'utf8');
const cachedMarkup = readMarkup();
const getMarkup = () => (process.env.NODE_ENV === 'development' ? readMarkup() : cachedMarkup);

export const views = [...cachedMarkup.matchAll(/id="view-([a-z-]+)"/g)].map(m => m[1]);

// Where the element with this id has its content: [start, end] offsets in html
function inner(html, id) {
  const open = new RegExp(`<([a-z0-9]+)\\b[^>]*\\bid="${id}"[^>]*>`).exec(html);
  if (!open) throw new Error(`#${id} is missing from app-markup.html`);
  const start = open.index + open[0].length;
  const tags = new RegExp(`<(/?)${open[1]}\\b[^>]*>`, 'g');
  tags.lastIndex = start;
  for (let depth = 1, tag; (tag = tags.exec(html));) {
    depth += tag[1] ? -1 : 1;
    if (!depth) return [start, tag.index];
  }
  throw new Error(`#${id} is not closed in app-markup.html`);
}

const replaceInner = (html, id, fn) => {
  const [start, end] = inner(html, id);
  return html.slice(0, start) + fn(html.slice(start, end)) + html.slice(end);
};

function markupFor(view) {
  // Mark this route's section as the open one, so a reload never flashes Home first
  let html = getMarkup().replace(/<[a-z]+\b[^>]*\bid="view-([a-z-]+)"[^>]*>/g, (tag, id) => {
    const closed = tag.replace(/(class="[^"]*?)\s+active\b/, '$1').replace('>', ` data-title="${esc(viewMeta(id).title)}">`);
    return id === view ? closed.replace('class="', 'class="active ') : closed;
  });
  // Home and About are written out in the markup. On other pages keep them in a
  // <template> (app.js puts them back), so each URL has only its own text.
  for (const id of ['home', 'about']) {
    if (id !== view) html = replaceInner(html, `view-${id}`, body => `<template data-restore>${body}</template>`);
  }
  if (view === 'about') html = replaceInner(html, 'view-about', body => body + faqHtml());
  // one <h1> per page; Home and About already show theirs
  if (view !== 'home' && view !== 'about' && VIEWS[view]) {
    const [start] = inner(html, `view-${view}`);
    html = `${html.slice(0, start)}<h1 class="seo-h1">${esc(viewMeta(view).h1)}</h1>${html.slice(start)}`;
  }
  const text = prefill(view);
  if (text) html = replaceInner(html, viewMeta(view).container, () => text);
  return html;
}

export default function AppScreen({ view }) {
  return (
    <>
      <div style={{ display: 'contents' }} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: markupFor(view) }} />
      {/* deferred scripts run in this order, before DOMContentLoaded */}
      {scripts.map(src => <script key={src} src={src} defer />)}
    </>
  );
}
