import Shell from '../Shell';
import JsonLd from '../../_seo/JsonLd';
import { SITE_NAME, absolute, breadcrumbs, clip, pageMetadata, shortName, subjectData, subjects } from '../../_seo/site';

export const dynamicParams = false;
export const generateStaticParams = () => subjects().map(s => ({ subject: s.id }));

function load(id) {
  const subject = subjects().find(s => s.id === id);
  const data = subjectData(subject);
  const name = shortName(subject.name);
  const path = `/subjects/${id}/`;
  return {
    subject, data, name, path,
    title: `${name}: অধ্যায়ভিত্তিক প্রস্তুতি`,
    description: clip(`${name} এর ${data.topics.length}টি অধ্যায়ের নোট, টেবিল, MCQ ও লিখিত সমাধান। ${data.examWeight || ''} সূত্র: ${subject.textbook}`),
    trail: [[SITE_NAME, '/'], ['বিষয়', '/subjects/'], [name, path]]
  };
}

export async function generateMetadata({ params }) {
  return pageMetadata(load((await params).subject));
}

export default async function Page({ params }) {
  const { subject, data, path, title, description, trail } = load((await params).subject);
  return (
    <Shell trail={trail}>
      <JsonLd graph={[breadcrumbs(trail), {
        '@type': 'Course', name: subject.name, description, url: absolute(path), inLanguage: 'bn', isAccessibleForFree: true,
        provider: { '@type': 'EducationalOrganization', name: SITE_NAME, url: absolute('/') }
      }]} />
      <h1>{title}</h1>
      <p className="gd-lead">{`${subject.name}। ${data.topics.length}টি অধ্যায়, বিনামূল্যে।`}</p>
      {data.examWeight && <p><strong>পরীক্ষায় গুরুত্ব:</strong> {data.examWeight}</p>}
      <p><strong>মূল বই:</strong> {data.textbookRef || subject.textbook}</p>
      <h2>কোন কোন অধ্যায় আছে?</h2>
      <ol className="gd-list">
        {data.topics.map(t => <li key={t.id}><a href={`${path}${t.id}/`}>{t.title}</a></li>)}
      </ol>
      <a className="gd-cta" href="/subject-care/">অ্যাপে পড়ুন ও অগ্রগতি রাখুন</a>
    </Shell>
  );
}
