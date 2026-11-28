'use strict';
const works = window.portfolioWorks;
const grid = document.getElementById('works');
function renderWorks(filter = 'all') {
 const visible = works.filter(work => filter === 'all' || work.category === filter);
 grid.replaceChildren();
 visible.forEach(work => {
  const article = document.createElement('article');
  article.className = 'work-card';
  const meta = document.createElement('div'); meta.className = 'work-meta';
  const label = document.createElement('span'); label.textContent = work.label;
  const type = document.createElement('span'); type.textContent = 'PDF';
  meta.append(label, type);
  const heading = document.createElement('h3');
  const title = document.createElement('a'); title.href = 'reader.html?work=' + work.id; title.textContent = work.title;
  heading.append(title);
  const description = document.createElement('p'); description.textContent = work.description;
  const actions = document.createElement('div'); actions.className = 'work-actions';
  const read = document.createElement('a'); read.href = title.href; read.textContent = 'Read sample ↗'; read.setAttribute('aria-label', 'Read ' + work.title);
  const download = document.createElement('a'); download.href = 'pdfs/' + work.file; download.download = work.file; download.textContent = 'Download PDF'; download.setAttribute('aria-label', 'Download ' + work.title + ' PDF');
  actions.append(read, download);
  article.append(meta, heading, description, actions); grid.append(article);
 });
 document.getElementById('result-count').textContent = visible.length + ' writing samples shown';
}
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
 document.querySelectorAll('[data-filter]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
 renderWorks(button.dataset.filter);
}));
renderWorks();
document.getElementById('year').textContent = new Date().getFullYear();
