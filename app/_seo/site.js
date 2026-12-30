// Facts shared by metadata, structured data, sitemap, robots.txt and llms.txt.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export const SITE_NAME = 'অধ্যবসায়';
export const SITE_ALT_NAME = 'Oddhoboshay';
export const SITE_SUMMARY = 'বিসিএস, ব্যাংক, প্রকৌশল, আইটি ও সরকারি চাকরির প্রস্তুতির ফ্রি স্টাডি প্ল্যাটফর্ম।';

// The public address, e.g. SITE_URL=https://example.com npm run build
// Without it the build still works, but canonical links and the sitemap are left out:
// a wrong domain there is worse than none.
export const SITE_URL = (process.env.SITE_URL || '').replace(/\/+$/, '');
export const absolute = (path) => (SITE_URL ? SITE_URL + path : undefined);

export const readData = (file) => JSON.parse(readFileSync(join(process.cwd(), 'public', 'data', file), 'utf8'));

export const catalog = () => readData('study/catalog.json');
export const subjects = () => catalog().subjects.filter(s => s.status === 'live');
export const subjectData = (subject) => readData(`study/${subject.file}`);

// "বাংলা ২য় পত্র (ভাষা ও ব্যাকরণ — পূর্ণাঙ্গ ১২ অধ্যায়)" -> "বাংলা ২য় পত্র"
export const shortName = (name) => String(name).split(' (')[0].trim();
export const clip = (text, max = 158) => {
  const clean = String(text || '').replace(/\*\*|==|`|\[\[|\]\]/g, '').replace(/\s+/g, ' ').trim();
  return clean.length <= max ? clean : `${clean.slice(0, clean.lastIndexOf(' ', max - 1))}…`;
};

export function breadcrumbs(trail) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absolute(path) }))
  };
}

export function pageMetadata({ title, description, path, index = true, type = 'website' }) {
  const fullTitle = path === '/' ? title : `${title} | ${SITE_NAME}`;
  return {
    title: fullTitle,
    description,
    alternates: SITE_URL ? { canonical: absolute(path) } : undefined,
    robots: index ? { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' } : { index: false, follow: true },
    openGraph: { type, title: fullTitle, description, url: absolute(path), siteName: SITE_NAME, locale: 'bn_BD', images: SITE_URL ? [{ url: absolute('/og.png'), width: 1200, height: 630 }] : undefined },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: SITE_URL ? [absolute('/og.png')] : undefined }
  };
}
