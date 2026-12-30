// Plain reading pages: no app scripts, all text in the HTML.
import { SITE_NAME } from '../_seo/site';

export default function Shell({ trail, children }) {
  return (
    <>
      <link rel="stylesheet" href="/guide.css" precedence="default" />
      <header className="gd-top">
        <a className="gd-brand" href="/"><img src="/icons/icon.svg?v=2" alt="" width="32" height="32" />{SITE_NAME}</a>
        <nav aria-label="প্রধান মেনু">
          <a href="/subjects/">বিষয়</a>
          <a href="/job-solution/">প্রশ্নব্যাংক</a>
          <a href="/custom-exam/">মডেল টেস্ট</a>
          <a href="/about/">সম্পর্কে</a>
        </nav>
      </header>
      <main className="gd bn-text">
        <nav className="gd-crumbs" aria-label="breadcrumb">
          {trail.map(([name, path], i) => (i < trail.length - 1
            ? <span key={path}><a href={path}>{name}</a> / </span>
            : <span key={path} aria-current="page">{name}</span>))}
        </nav>
        {children}
      </main>
    </>
  );
}
