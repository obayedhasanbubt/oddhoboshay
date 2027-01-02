// Top section menu + About page + section-aware layout. Reuses the existing sidebar
// nav buttons, so every view still renders exactly as it did before.
(function () {
  const SECTIONS = {
    home: ['home'],
    about: ['about'],
    study: ['subject-care', 'job-solution', 'exam-archive', 'exam-tracks', 'higher-study', 'ielts-hub', 'bookmarks', 'career-guide', 'viva-hub', 'written-archive'],
    exam: ['custom-exam', 'mistake-bank', 'leaderboard'],
    daily: ['editorials', 'current-affairs', 'vocab', 'spelling', 'blueprint'],
    tools: ['typing-office', 'pdf-vault', 'flashcards', 'syllabus-tracker', 'study-timer', 'quick-notes']
  };

  function go(view) {
    document.querySelector(`.nav-item[data-view="${view}"]`)?.click();
    window.scrollTo({ top: 0 });
  }

  function syncSection() {
    const view = (document.querySelector('.view-section.active')?.id || 'view-home').slice(5);
    const section = Object.keys(SECTIONS).find(k => SECTIONS[k].includes(view)) || 'account';
    document.body.dataset.section = section;
    document.querySelectorAll('.secnav button').forEach(b => {
      if (b.dataset.sec === section) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
  }

  document.querySelectorAll('[data-go]').forEach(el => el.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return; // footer links can still open in a new tab
    e.preventDefault();
    go(el.dataset.go);
  }));

  document.querySelectorAll('[data-ab-tab]').forEach(btn => btn.addEventListener('click', () => {
    const id = btn.dataset.abTab;
    const scope = btn.closest('#view-about') || document;
    scope.querySelectorAll('[data-ab-tab]').forEach(b => {
      const act = b.dataset.abTab === id;
      b.classList.toggle('active', act);
      b.setAttribute('aria-selected', act ? 'true' : 'false');
    });
    scope.querySelectorAll('[data-ab-panel]').forEach(p => {
      p.classList.toggle('hidden', p.dataset.abPanel !== id);
    });
  }));

  const observer = new MutationObserver(syncSection);
  document.querySelectorAll('.view-section').forEach(s => observer.observe(s, { attributes: true, attributeFilter: ['class'] }));
  syncSection();
})();
