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

const english = document.documentElement.lang === 'en';
const rayenceImages = new Set(['medical-ai', 'engine-optimization', 'sensor-dataset']);
const exampleNote = english
  ? 'Example based on public data'
  : '공개 데이터 기반 예시';

const preview = document.createElement('dialog');
preview.className = 'research-preview';
preview.setAttribute('aria-labelledby', 'preview-caption');
preview.innerHTML = '<button type="button">×</button><img alt=""><p id="preview-caption"></p>';
const closePreview = preview.querySelector('button');
closePreview.setAttribute('aria-label', english ? 'Close' : '닫기');
closePreview.onclick = () => preview.close();
preview.onclick = event => {
  if (event.target === preview) preview.close();
};
document.body.append(preview);

// Empty paths retain a clearly marked placeholder. Failed loads also fall back safely.
document.querySelectorAll('[data-project-image]').forEach(img => {
  const path = (window.PORTFOLIO_RESEARCH_IMAGES || {})[img.dataset.projectImage];
  if (!path || typeof path !== 'string') return;
  const caption = img.closest('figure').querySelector('figcaption');
  const frame = document.createElement('div');
  frame.className = 'research-image-frame';
  img.before(frame);
  frame.append(img);
  const placeholderAlt = img.alt;
  const title = img.closest('article').querySelector('h3').textContent;
  img.addEventListener('load', () => {
    if (img.getAttribute('src') === path) {
      img.alt = title;
      caption.textContent = rayenceImages.has(img.dataset.projectImage) ? `${title} (${exampleNote})` : title;
      const zoom = document.createElement('button');
      zoom.type = 'button';
      zoom.className = 'research-zoom';
      zoom.setAttribute('aria-label', english ? 'Enlarge ' + title : title + ' 이미지 확대');
      zoom.onclick = () => {
        const full = preview.querySelector('img');
        full.src = path;
        full.alt = title;
        preview.querySelector('p').textContent = caption.textContent;
        preview.showModal();
      };
      frame.append(zoom);
    }
  }, { once: true });
  img.addEventListener('error', () => {
    img.src = 'assets/research/placeholder.svg';
    img.alt = placeholderAlt;
    caption.textContent = document.documentElement.lang === 'en' ? 'Image pending' : '이미지 자료 준비 중';
  }, { once: true });
  img.src = path;
});
