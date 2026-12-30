// What each app page says before any JavaScript runs: a heading, a direct answer
// and the real list from the data files. The app replaces it when it starts.
import { catalog, readData, shortName, subjects } from './site';
import { esc } from './html';
import { viewMeta } from './views';

const list = (items) => (items.length ? `<ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>` : '');
const section = (heading, body) => (body ? `<h2>${esc(heading)}</h2>${body}` : '');
const named = (name, note) => `<strong>${esc(name)}</strong>${note ? `: ${esc(note)}` : ''}`;

const BODY = {
  'subject-care': () => section('কোন কোন বিষয় পড়া যায়?', list(subjects().map(s => `<a href="/subjects/${s.id}/">${esc(s.name)}</a>`))),
  'job-solution': () => {
    const { banks, totalQuestions } = readData('study/banks-index.json');
    return `<p>মোট ${totalQuestions}টি প্রশ্ন, ${banks.length}টি ব্যাংকে ভাগ করা।</p>` +
      section('কোন কোন প্রশ্নব্যাংক আছে?', list(banks.map(b => named(b.name, `${b.count}টি প্রশ্ন। ${b.desc || ''}`))));
  },
  'exam-tracks': () => section('পরীক্ষাগুলো', list(catalog().examTracks.map(t => named(t.name, '')))),
  'higher-study': () => section('ভর্তি ট্র্যাক', list(readData('higher-study/index.json').tracks.map(t => named(t.name, t.university)))),
  'career-guide': () => {
    const guide = readData('career-guide.json');
    return `<h2>বিসিএস কী?</h2><p>${esc(guide.bcsIntro.summary)}</p>`;
  },
  'viva-hub': () => {
    const hub = readData('viva-hub.json');
    return `<p>${esc(hub.disclaimer)}</p>` + section('বোর্ডের ধরন', list(hub.categories.map(c => named(c.name || c.title || c.label, c.desc))));
  },
  'written-archive': () => {
    const archive = readData('written-archive.json');
    return `<p>${esc(archive.disclaimer)}</p>` + section('বিভাগ', list(archive.categories.map(c => named(c.name || c.title || c.label, c.desc))));
  },
  vocab: () => Object.values(readData('dictionary.json')).map(w =>
    `<div class="vocab-card"><h2>${esc(w.word)}</h2><p>${esc(w.bn)}</p><p>${esc(w.en)}</p></div>`).join(''),
  spelling: () => readData('spelling.json').map(s =>
    `<div class="vocab-card"><h2>${esc(s.correct)}</h2><p>${esc(s.bn)}</p><p>ভুল বানান: ${esc((s.wrong || []).join(', '))}</p></div>`).join(''),
  blueprint: () => {
    const { overview } = readData('blueprint.json');
    return `<h2>${esc(overview.headline)}</h2><p>${esc(overview.subtitle)}</p>`;
  }
};

export function prefill(view) {
  const meta = viewMeta(view);
  if (!meta.index || !meta.container) return '';
  let body = '';
  try { body = BODY[view]?.() || ''; } catch (err) { console.warn(`SEO prefill for ${view} failed: ${err.message}`); }
  return `<div class="seo-prefill bn-text"><p>${esc(meta.description)}</p>${body}</div>`;
}

export const FAQ = [
  ['অধ্যবসায় কি ফ্রি?', 'হ্যাঁ। বই, প্রশ্নব্যাংক, মডেল টেস্ট ও ভোকাবুলারি সবই বিনামূল্যে ব্যবহার করা যায়।'],
  ['অ্যাকাউন্ট ছাড়া কী করা যায়?', 'অ্যাকাউন্ট ছাড়াই পড়ার সব অংশ দেখা যায়। পরীক্ষা দিয়ে ফলাফল ও ভুল প্রশ্ন সেভ রাখতে ফ্রি অ্যাকাউন্ট লাগে।'],
  ['ইন্টারনেট ছাড়া কি পড়া যায়?', 'একবার খোলা পেজ ও পড়া অধ্যায় সাধারণত ইন্টারনেট ছাড়াও খোলে। না-খোলা প্রশ্নব্যাংক লোড করতে ইন্টারনেট লাগে।'],
  ['ফোনে অ্যাপের মতো ব্যবহার করা যাবে?', 'যাবে। পেজের নিচের Install App বোতাম চাপলে ফোনের হোম স্ক্রিনে যোগ হয়।']
];
export const faqHtml = () => `<div class="seo-faq bn-text">${FAQ.map(([q, a]) => `<h2>${esc(q)}</h2><p>${esc(a)}</p>`).join('')}</div>`;
export { shortName };
