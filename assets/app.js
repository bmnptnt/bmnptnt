'use strict';
const filters = document.querySelectorAll('[data-filter]');
const publications = document.querySelectorAll('[data-kind]');
filters.forEach(button => {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    filters.forEach(filter => {
      const active = filter === button;
      filter.classList.toggle('active', active);
      filter.setAttribute('aria-pressed', String(active));
    });
    let count = 0;
    publications.forEach(publication => {
      publication.hidden = selected !== 'all' && publication.dataset.kind !== selected;
      if (!publication.hidden) count++;
    });
    document.getElementById('filter-status').textContent = document.documentElement.lang === 'en' ? `${count} publications shown.` : `${count}편의 논문을 표시합니다.`;
  });
});
document.getElementById('year').textContent = new Date().getFullYear();

// Empty paths retain a clearly marked placeholder. Failed loads also fall back safely.
document.querySelectorAll('[data-project-image]').forEach(img => {
  const path = (window.PORTFOLIO_RESEARCH_IMAGES || {})[img.dataset.projectImage];
  if (!path || typeof path !== 'string') return;
  const caption = img.closest('figure').querySelector('figcaption');
  const placeholderAlt = img.alt;
  const title = img.closest('article').querySelector('h3').textContent;
  img.addEventListener('load', () => {
    if (img.getAttribute('src') === path) {
      img.alt = title;
      caption.textContent = title;
    }
  });
  img.addEventListener('error', () => {
    img.src = 'assets/research/placeholder.svg';
    img.alt = placeholderAlt;
    caption.textContent = document.documentElement.lang === 'en' ? 'Image pending' : '이미지 자료 준비 중';
  }, { once: true });
  img.src = path;
});
