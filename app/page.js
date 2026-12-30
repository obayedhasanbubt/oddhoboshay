import AppScreen from './AppScreen';
import JsonLd from './_seo/JsonLd';
import { SITE_ALT_NAME, SITE_NAME, SITE_SUMMARY, absolute, pageMetadata } from './_seo/site';
import { viewMeta } from './_seo/views';

export const metadata = pageMetadata({ ...viewMeta('home'), path: '/' });

export default function Page() {
  return (
    <>
      <JsonLd graph={[
        { '@type': 'EducationalOrganization', '@id': absolute('/#organization'), name: SITE_NAME, alternateName: SITE_ALT_NAME, description: SITE_SUMMARY, url: absolute('/'), logo: absolute('/icons/icon-512.png') },
        { '@type': 'WebSite', name: SITE_NAME, alternateName: SITE_ALT_NAME, url: absolute('/'), inLanguage: 'bn', publisher: { '@id': absolute('/#organization') } }
      ]} />
      <AppScreen view="home" />
    </>
  );
}
