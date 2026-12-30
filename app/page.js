// The app screen. The markup and the scripts in /public are the existing
// application, served by Next.js. Views will move into React components one by one.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import scripts from './scripts.json';

const markup = readFileSync(join(process.cwd(), 'app', 'app-markup.html'), 'utf8');

export default function Page() {
  return (
    <>
      <div style={{ display: 'contents' }} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: markup }} />
      {/* deferred scripts run in this order, before DOMContentLoaded */}
      {scripts.map(src => <script key={src} src={src} defer />)}
    </>
  );
}
