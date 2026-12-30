// The app screen. The markup and the scripts in /public are the existing
// application, served by Next.js. Views will move into React components one by one.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import scripts from './scripts.json';

const markup = readFileSync(join(process.cwd(), 'app', 'app-markup.html'), 'utf8');

export const views = [...markup.matchAll(/id="view-([a-z-]+)"/g)].map(m => m[1]);

// Mark this route's section as the open one, so a reload never flashes Home first
function markupFor(view) {
  return markup.replace(/<[a-z]+\b[^>]*\bid="view-([a-z-]+)"[^>]*>/g, (tag, id) => {
    const closed = tag.replace(/(class="[^"]*?)\s+active\b/, '$1');
    return id === view ? closed.replace('class="', 'class="active ') : closed;
  });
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
