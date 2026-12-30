import { views } from './AppScreen';
import { SITE_URL, absolute, subjectData, subjects } from './_seo/site';
import { viewMeta, viewPath } from './_seo/views';

export const dynamic = 'force-static';

export default function sitemap() {
  if (!SITE_URL) return [];
  const paths = [
    ...views.filter(v => viewMeta(v).index).map(viewPath),
    '/subjects/',
    ...subjects().flatMap(s => [`/subjects/${s.id}/`, ...subjectData(s).topics.map(t => `/subjects/${s.id}/${t.id}/`)])
  ];
  return paths.map(path => ({ url: absolute(path) }));
}
