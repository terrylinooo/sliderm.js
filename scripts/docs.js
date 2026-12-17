/**
 * Update the website in the directory `docs`: copy the built files, write their sizes on the home
 * page, and make the reference page from README.md.
 */
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { marked } = require('marked');

const root = path.join(__dirname, '..');
const docs = path.join(root, 'docs');
const read = (...names) => fs.readFileSync(path.join(...names), 'utf8');

// The built files
const lib = path.join(docs, 'lib');
fs.rmSync(lib, { recursive: true, force: true });
fs.mkdirSync(lib);
['js', 'css'].forEach((type) => {
  fs.readdirSync(path.join(root, 'dist', type)).forEach((name) => {
    fs.copyFileSync(path.join(root, 'dist', type, name), path.join(lib, name));
  });
});

// Their sizes
const home = read(docs, 'index.html').replace(
  /<!--size (\S+)-->.*/g,
  (_, name) => {
    const file = fs.readFileSync(path.join(lib, name));
    const [size, zipped] = [file, zlib.gzipSync(file)].map(
      ({ length }) => `<td class="n">${(length / 1000).toFixed(1)} KB</td>`,
    );
    return `<!--size ${name}-->${size}${zipped}</tr>`;
  },
);
fs.writeFileSync(path.join(docs, 'index.html'), home);

// The reference
const readme = read(root, 'README.md');
const start = readme.indexOf('## Getting started');
const end = readme.indexOf('## About');
if (start < 0 || end < 0) {
  throw new Error('The sections "Getting started" and "About" are missing in README.md.');
}
const toc = [];
const renderer = new marked.Renderer();
const { table } = renderer;
renderer.heading = (text, level) => {
  const id = text
    .replace(/<[^>]+>/g, '')
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-');
  if (level === 2) {
    toc.push(`<li><a href="#${id}">${text}</a></li>`);
  }
  return `<h${level} id="${id}">${text}</h${level}>\n`;
};
renderer.table = (...args) => `<div class="table">${table.apply(renderer, args)}</div>\n`;
const content = marked.parse(readme.slice(start, end), { renderer });
const page = read(__dirname, 'reference.html')
  .replace('{{toc}}', () => toc.join('\n      '))
  .replace('{{content}}', () => content);
fs.mkdirSync(path.join(docs, 'reference'), { recursive: true });
fs.writeFileSync(path.join(docs, 'reference', 'index.html'), page);
