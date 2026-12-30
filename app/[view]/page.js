import AppScreen, { views } from '../AppScreen';
import JsonLd from '../_seo/JsonLd';
import { FAQ } from '../_seo/prefill';
import { SITE_NAME, breadcrumbs, pageMetadata } from '../_seo/site';
import { viewMeta, viewPath } from '../_seo/views';

export const dynamicParams = false;

export function generateStaticParams() {
  return views.filter(view => view !== 'home').map(view => ({ view }));
}

export async function generateMetadata({ params }) {
  const { view } = await params;
  return pageMetadata({ ...viewMeta(view), path: viewPath(view) });
}

export default async function Page({ params }) {
  const { view } = await params;
  const graph = [breadcrumbs([[SITE_NAME, '/'], [viewMeta(view).title, viewPath(view)]])];
  if (view === 'about') graph.push({ '@type': 'FAQPage', mainEntity: FAQ.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) });
  return (
    <>
      {viewMeta(view).index && <JsonLd graph={graph} />}
      <AppScreen view={view} />
    </>
  );
}
