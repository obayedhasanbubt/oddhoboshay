import Shell from '../../Shell';
import JsonLd from '../../../_seo/JsonLd';
import { block, diagram, inline } from '../../../_seo/html';
import { SITE_NAME, absolute, breadcrumbs, clip, pageMetadata, shortName, subjectData, subjects } from '../../../_seo/site';

export const dynamicParams = false;
export const generateStaticParams = () => subjects().flatMap(s => subjectData(s).topics.map(t => ({ subject: s.id, topic: t.id })));

function load({ subject: id, topic: topicId }) {
  const subject = subjects().find(s => s.id === id);
  const { topics } = subjectData(subject);
  const i = topics.findIndex(t => t.id === topicId);
  const topic = topics[i];
  const name = shortName(subject.name);
  const path = `/subjects/${id}/${topicId}/`;
  return {
    topic, name, path, subjectPath: `/subjects/${id}/`, previous: topics[i - 1], next: topics[i + 1],
    // the chapter number is noise in a search result
    title: `${topic.title.replace(/^অধ্যায়\s*[০-৯0-9]+\s*[:ঃ]\s*/, '')} (${name})`,
    description: clip(topic.basicsBn),
    trail: [[SITE_NAME, '/'], ['বিষয়', '/subjects/'], [name, `/subjects/${id}/`], [topic.title, path]]
  };
}

export async function generateMetadata({ params }) {
  return pageMetadata({ ...load(await params), type: 'article' });
}

const Html = ({ as: Tag = 'span', html, ...rest }) => <Tag {...rest} dangerouslySetInnerHTML={{ __html: html }} />;
const Drawing = ({ of }) => (of.diagram ? <Html as="div" html={diagram(of.diagram, of.diagramCaption)} /> : null);
const Block = ({ label, text }) => (text ? <><p><strong>{label}</strong></p><Html as="div" html={block(Array.isArray(text) ? text.join('\n') : text)} /></> : null);

export default async function Page({ params }) {
  const { topic, path, title, description, trail, subjectPath, previous, next } = load(await params);
  const { sections = [], tables = [], formulas = [], workedExamples = [], setterTraps = [], mcqs = [], written = [] } = topic;
  return (
    <Shell trail={trail}>
      <JsonLd graph={[breadcrumbs(trail), {
        '@type': ['Article', 'LearningResource'], headline: clip(title, 110), description, url: absolute(path), inLanguage: 'bn',
        isAccessibleForFree: true, about: topic.title,
        publisher: { '@type': 'EducationalOrganization', name: SITE_NAME, url: absolute('/') }
      }]} />
      <article>
        <h1>{topic.title}</h1>
        <Html as="p" className="gd-lead" html={inline(topic.basicsBn)} />
        <p className="gd-source"><strong>সূত্র:</strong> {topic.textbook}</p>

        {sections.map((s, i) => (
          <section key={i}>
            <Html as="h2" html={inline(s.heading)} />
            {s.body && <Html as="div" html={block(s.body)} />}
            <Drawing of={s} />
            {s.bullets?.length > 0 && <ul>{s.bullets.map((b, j) => <Html as="li" key={j} html={inline(b)} />)}</ul>}
          </section>
        ))}

        {tables.map((t, i) => (
          <section key={i}>
            <Html as="h2" html={inline(t.title)} />
            <div className="gd-scroll">
              <table>
                <thead><tr>{t.headers.map((h, j) => <Html as="th" key={j} html={inline(h)} />)}</tr></thead>
                <tbody>{t.rows.map((row, j) => <tr key={j}>{row.map((c, k) => <Html as="td" key={k} html={inline(c)} />)}</tr>)}</tbody>
              </table>
            </div>
          </section>
        ))}

        {formulas.length > 0 && (
          <section>
            <h2>গুরুত্বপূর্ণ সূত্র</h2>
            <ul>{formulas.map((f, i) => (
              <li key={i}>{typeof f === 'string' ? <Html html={inline(f)} /> : <><strong>{f.name}:</strong> <Html html={inline(f.eq)} />{f.note && <> (<Html html={inline(f.note)} />)</>}</>}</li>
            ))}</ul>
          </section>
        )}

        {workedExamples.length > 0 && (
          <section>
            <h2>সমাধানসহ উদাহরণ</h2>
            {workedExamples.map((e, i) => (
              <div className="gd-box" key={i}>
                <Html as="h3" html={inline(e.title)} />
                <Html as="div" html={block(e.problem)} />
                <Drawing of={e} />
                <Block label="সমাধান" text={e.steps} />
                <Block label="শর্টকাট" text={e.shortcut} />
              </div>
            ))}
          </section>
        )}

        {setterTraps.length > 0 && (
          <section>
            <h2>পরীক্ষায় কোথায় ভুল হয়?</h2>
            <ul>{setterTraps.map((t, i) => <Html as="li" key={i} html={inline(t)} />)}</ul>
          </section>
        )}

        {mcqs.length > 0 && (
          <section>
            <h2>অনুশীলন MCQ (উত্তরসহ)</h2>
            {mcqs.map((m, i) => (
              <div className="gd-box" key={i}>
                <Html as="h3" html={inline(m.q)} />
                <ol type="A">{m.options.map((o, j) => <Html as="li" key={j} className={j === m.ans ? 'gd-right' : undefined} html={inline(o)} />)}</ol>
                <p><strong>সঠিক উত্তর:</strong> <Html html={inline(m.options[m.ans])} /></p>
                {m.exp && <Html as="div" html={block(m.exp)} />}
              </div>
            ))}
          </section>
        )}

        {written.length > 0 && (
          <section>
            <h2>লিখিত প্রশ্ন ও সমাধান</h2>
            {written.map((w, i) => (
              <div className="gd-box" key={i}>
                <Html as="h3" html={inline(w.question || w.q || w.title)} />
                <Drawing of={w} />
                <Block label="কাঠামো" text={w.framework} />
                <Block label="মডেল উত্তর" text={w.modelAnswer || w.solution} />
              </div>
            ))}
          </section>
        )}
      </article>

      <nav className="gd-pager" aria-label="আগের ও পরের অধ্যায়">
        {previous ? <a href={`${subjectPath}${previous.id}/`}>← {previous.title}</a> : <span />}
        {next ? <a href={`${subjectPath}${next.id}/`}>{next.title} →</a> : <span />}
      </nav>
      <a className="gd-cta" href="/custom-exam/">এই বিষয়ে মডেল টেস্ট দিন</a>
    </Shell>
  );
}
