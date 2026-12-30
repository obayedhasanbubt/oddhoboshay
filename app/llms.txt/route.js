import { SITE_ALT_NAME, SITE_NAME, SITE_SUMMARY, SITE_URL, readData, subjectData, subjects } from '../_seo/site';
import { VIEWS, viewPath } from '../_seo/views';

export const dynamic = 'force-static';

export function GET() {
  const link = (name, path, note) => `- [${name}](${SITE_URL}${path})${note ? `: ${note}` : ''}`;
  const all = subjects();
  const banks = readData('study/banks-index.json');
  const lines = [
    `# ${SITE_NAME} (${SITE_ALT_NAME})`,
    `> ${SITE_SUMMARY} A free Bangla study site for BCS, bank, engineering and government job exams in Bangladesh.`,
    '',
    `It has ${all.length} subjects with chapter notes and ${banks.totalQuestions} multiple-choice questions in ${banks.banks.length} question banks.`,
    '',
    '## Subject guides',
    ...all.map(s => link(s.name, `/subjects/${s.id}/`, `${subjectData(s).topics.length} chapters`)),
    '',
    '## Main pages',
    ...Object.entries(VIEWS).filter(([view, m]) => m.index !== false && view !== 'home').map(([view, m]) => link(m.title, viewPath(view), m.description))
  ];
  return new Response(`${lines.join('\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
