'use strict';
const id = new URLSearchParams(location.search).get('work');
const work = window.portfolioWorks.find(item => item.id === id);
const root = document.getElementById('reader');
if (!work) {
 const section = document.createElement('section'); section.className = 'reader-error';
 const title = document.createElement('h1'); title.textContent = 'Find your next story.';
 const text = document.createElement('p'); text.textContent = 'This sample could not be found. Return to the writing collection to choose a piece.';
 section.append(title, text); root.append(section);
} else {
 document.title = work.title + ' — Harley Green';
 const intro = document.createElement('div'); intro.className = 'reader-intro';
 const copy = document.createElement('div');
 const label = document.createElement('p'); label.className = 'eyebrow'; label.textContent = work.label;
 const title = document.createElement('h1'); title.textContent = work.title;
 const description = document.createElement('p'); description.textContent = work.description;
 copy.append(label, title, description);
 intro.append(copy);
 const frame = document.createElement('iframe'); frame.className = 'pdf-frame'; frame.title = work.title + ' PDF'; frame.src = 'vendor/pdfjs/web/viewer.html?v=2&file=' + encodeURIComponent('../../../pdfs/' + work.file) + '#zoom=page-width';
 root.append(intro, frame);
}
