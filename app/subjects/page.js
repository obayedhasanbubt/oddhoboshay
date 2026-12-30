import Shell from './Shell';
import JsonLd from '../_seo/JsonLd';
import { SITE_NAME, breadcrumbs, pageMetadata, subjectData, subjects } from '../_seo/site';

const title = 'অধ্যায়ভিত্তিক পড়ার গাইড: বিসিএস, ব্যাংক, EEE ও IT';
const description = 'বিসিএস, ব্যাংক, প্রকৌশল ও আইটি চাকরির সব বিষয়ের অধ্যায়ভিত্তিক নোট, টেবিল, সূত্র, MCQ ও লিখিত সমাধান, এক জায়গায় বিনামূল্যে।';
const trail = [[SITE_NAME, '/'], ['বিষয়', '/subjects/']];

export const metadata = pageMetadata({ title, description, path: '/subjects/' });

export default function Page() {
  const all = subjects().map(s => ({ ...s, chapters: subjectData(s).topics.length }));
  const chapters = all.reduce((n, s) => n + s.chapters, 0);
  return (
    <Shell trail={trail}>
      <JsonLd graph={[breadcrumbs(trail)]} />
      <h1>{title}</h1>
      <p className="gd-lead">{`${all.length}টি বিষয়ের ${chapters}টি অধ্যায় বিনামূল্যে পড়া যায়। প্রতিটি অধ্যায়ে মূল ধারণা, টেবিল, পরীক্ষার ফাঁদ ও অনুশীলন প্রশ্ন আছে।`}</p>
      {[...new Set(all.map(s => s.group))].map(group => (
        <section key={group}>
          <h2>{group}</h2>
          <ul className="gd-list">
            {all.filter(s => s.group === group).map(s => (
              <li key={s.id}><a href={`/subjects/${s.id}/`}>{s.name}</a><span>{s.chapters} অধ্যায়</span></li>
            ))}
          </ul>
        </section>
      ))}
    </Shell>
  );
}
