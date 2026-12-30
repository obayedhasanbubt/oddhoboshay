import AppScreen, { views } from '../AppScreen';

export const dynamicParams = false;

export function generateStaticParams() {
  return views.filter(view => view !== 'home').map(view => ({ view }));
}

export default async function Page({ params }) {
  const { view } = await params;
  return <AppScreen view={view} />;
}
