// Server-side HTML for text from the data files. Uses the app's own math and
// diagram renderers, so a formula looks the same as inside the app.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export const esc = (value) => String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

let renderer;
function math() {
  if (renderer) return renderer;
  const window = {};
  for (const file of ['eee-diagrams.js', 'math-render.js']) {
    new Function('window', readFileSync(join(process.cwd(), 'public', file), 'utf8'))(window);
  }
  renderer = window.MathRender;
  return renderer;
}

export const inline = (text) => math().formatInlineMath(String(text ?? ''));
export const block = (text) => math().renderMathBlock(String(text ?? ''), { compact: true });
export const diagram = (key, caption) => (key ? math().renderDiagram(key, caption) : '');
