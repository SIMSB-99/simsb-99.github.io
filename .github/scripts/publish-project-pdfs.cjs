// Runs after Jekyll in CI. Keep one maintained PDF and preserve old public URLs.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const root = path.resolve(__dirname, '../..');
const site = path.join(root, '_site');
const publications = JSON.parse(fs.readFileSync(path.join(root, '_data/publications.json'), 'utf8'));
const escape = (value) => value.replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[character]));
const hash = (file) => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');

function inside(directory, url) {
  if (!url.startsWith('/') || url.startsWith('//') || /[?#\\]/.test(url)) {
    throw new Error(`Invalid local publication path: ${url}`);
  }
  const target = path.resolve(directory, '.' + url);
  if (!target.startsWith(directory + path.sep)) throw new Error(`Path escapes destination: ${url}`);
  return target;
}

// Validate all mappings before writing any output.
const jobs = Object.entries(publications).map(([key, publication]) => {
  const { project_url: project, legacy_project_url: legacy, source_pdf: source, pdf_url: pdf } = publication;
  if (!project.endsWith('/') || !legacy.endsWith('.html') || !pdf.endsWith('.pdf') ||
      path.posix.dirname(pdf) + '/' !== project) {
    throw new Error(`Invalid project/PDF association: ${key}`);
  }
  const sourceFile = inside(root, source);
  const original = inside(site, source);
  const destination = inside(site, pdf);
  const oldPage = inside(site, legacy);
  if (!fs.existsSync(inside(site, project + 'index.html')) || !fs.existsSync(original)) {
    throw new Error(`Missing Jekyll page or compatibility PDF: ${key}`);
  }
  if (hash(sourceFile) !== hash(original)) throw new Error(`Stale central PDF: ${key}`);
  if (fs.existsSync(oldPage) || fs.existsSync(destination)) throw new Error(`Output collision: ${key}`);
  return { key, publication, sourceFile, original, destination, oldPage };
});

for (const { key, publication, sourceFile, original, destination, oldPage } of jobs) {
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(sourceFile, destination);
  if (hash(original) !== hash(destination)) throw new Error(`PDF copy differs: ${key}`);
  const target = escape(publication.project_url);
  fs.writeFileSync(oldPage, `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(publication.title)}</title>
<link rel="canonical" href="${target}">
<meta http-equiv="refresh" content="0;url=${target}">
</head><body><p>This project has moved. <a href="${target}">Open the project page</a>.</p></body></html>
`);
  console.log(`Published ${publication.pdf_url}; retained ${publication.source_pdf} and redirected ${publication.legacy_project_url}`);
}
