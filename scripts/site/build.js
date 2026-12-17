/**
 * Build the website in the directory `docs`, in all languages. The texts of the home page are in
 * `locales`, and the docs are made from README.md and its translations in `readmes`.
 */
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { marked } = require('marked');

const root = path.join(__dirname, '..', '..');
const docs = path.join(root, 'docs');
const lib = path.join(docs, 'lib');
const site = 'https://terrylinooo.github.io/sliderm.js/';
const languages = {
  en: 'English',
  'zh-tw': '繁體中文',
  'zh-cn': '简体中文',
  ja: '日本語',
  ko: '한국어',
  fr: 'Français',
  de: 'Deutsch',
  es: 'Español',
  pt: 'Português',
  it: 'Italiano',
  ru: 'Русский',
  tr: 'Türkçe',
  ar: 'العربية',
  vi: 'Tiếng Việt',
  id: 'Bahasa Indonesia',
};
const codes = Object.keys(languages);
// The names of the languages for browsers.
const tags = { 'zh-tw': 'zh-Hant-TW', 'zh-cn': 'zh-Hans-CN' };
const tag = (code) => tags[code] || code;
const folder = (code) => (code === 'en' ? '' : `${code}/`);

const read = (...names) => fs.readFileSync(path.join(...names), 'utf8');
const write = (name, content) => {
  const file = path.join(docs, name);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
};

/**
 * Replace each `{{name}}` in a template.
 */
const fill = (template, values) =>
  template.replace(/\{\{(.+?)\}\}/g, (_, name) => {
    if (name.startsWith('size ')) {
      const size = name
        .split(' ')
        .slice(1)
        .reduce((sum, file) => sum + zlib.gzipSync(fs.readFileSync(path.join(lib, file))).length, 0);
      return String(Math.round(size / 1000));
    }
    if (typeof values[name] !== 'string') {
      throw new Error(`The text "${name}" is missing for ${values.lang}.`);
    }
    return values[name];
  });

/**
 * Write what the page needs to know about its translations.
 *
 * @param page The path of the page in the folder of a language.
 * @param base The path from the page to the directory `docs`.
 */
const link = (code, page, base, label) => ({
  lang: tag(code),
  dir: code === 'ar' ? 'rtl' : 'ltr',
  root: base,
  url: `${site}${folder(code)}${page}`,
  alternates: [...codes.map((one) => [tag(one), one]), ['x-default', 'en']]
    .map(([name, one]) => `<link rel="alternate" hreflang="${name}" href="${site}${folder(one)}${page}">`)
    .join('\n  '),
  languages: `<details class="languages">
      <summary aria-label="${label}: ${languages[code]}">${languages[code]}</summary>
      <nav aria-label="${label}">${codes
    .map((one) => {
      const current = one === code ? ' aria-current="true"' : '';
      const href = `${base}${folder(one)}${page}` || './';
      return `<a href="${href}" lang="${tag(one)}" hreflang="${tag(one)}"${current}>${languages[one]}</a>`;
    })
    .join('')}</nav>
    </details>`,
});

/**
 * Make the docs from a README: everything between the demos and the words about the author.
 */
const parse = (readme) => {
  const text = readme.replace(/^```[^]*?^```/gm, (code) => code.replace(/^#/gm, ' '));
  const heads = [...text.matchAll(/^## .*$/gm)].map(({ index }) => index);
  const toc = [];
  const renderer = new marked.Renderer();
  const { table } = renderer;
  renderer.heading = (title, level) => {
    // The same names as on GitHub.
    const id = title
      .replace(/<[^>]+>/g, '')
      .toLowerCase()
      .replace(/[^\p{L}\p{M}\p{N}_\s-]/gu, '')
      .replace(/\s/g, '-');
    if (level === 2) {
      toc.push([id, title]);
    }
    return `<h${level} id="${id}">${title}</h${level}>\n`;
  };
  renderer.table = (...args) => `<div class="table">${table.apply(renderer, args)}</div>\n`;
  const content = marked
    .parse(readme.slice(heads[2], heads[heads.length - 1]), { renderer })
    .replace(/<pre>/g, '<pre dir="ltr">');
  return { toc, content };
};

fs.rmSync(lib, { recursive: true, force: true });
fs.mkdirSync(lib, { recursive: true });
['js', 'css'].forEach((type) => {
  fs.readdirSync(path.join(root, 'dist', type)).forEach((name) => {
    fs.copyFileSync(path.join(root, 'dist', type, name), path.join(lib, name));
  });
});

const [home, reference] = ['home', 'reference'].map((name) => read(__dirname, `${name}.html`));
codes.forEach((code) => {
  const { js, ...texts } = JSON.parse(read(__dirname, 'locales', `${code}.json`));
  const { toc, content } = parse(
    read(root, code === 'en' ? 'README.md' : `readmes/README.${code}.md`),
  );
  const base = code === 'en' ? '' : '../';
  const [accessibility] = toc[toc.length - 2];
  write(
    `${folder(code)}index.html`,
    fill(home, {
      ...texts,
      ...link(code, '', base, texts.language),
      accessibility,
      texts: JSON.stringify(js).replace(/</g, '\\u003c'),
    }),
  );
  write(
    `${folder(code)}reference/index.html`,
    fill(reference, {
      ...texts,
      ...link(code, 'reference/', `${base}../`, texts.language),
      toc: toc.map(([id, title]) => `<li><a href="#${id}">${title}</a></li>`).join('\n      '),
      content,
    }),
  );
});

write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${codes
    .flatMap((code) => ['', 'reference/'].map((page) => `  <url><loc>${site}${folder(code)}${page}</loc></url>`))
    .join('\n')}
</urlset>
`,
);
