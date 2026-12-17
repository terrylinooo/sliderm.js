/* eslint-disable no-console */
/**
 * Run the tests of page.js in an installed Chrome or Chromium, without a window.
 * Set the environment variable CHROME if it isn't found.
 *
 * The page sends its result to a local server. The option --dump-dom would be shorter, but
 * it needs a virtual time, in which there are no frames: no resizing, scrolling or transitions.
 */
const { spawn } = require('child_process');
const fs = require('fs');
const http = require('http');
const os = require('os');
const path = require('path');

const root = path.join(__dirname, '../..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
// Nothing else is served.
const files = [
  'tests/browser/index.html',
  'tests/browser/page.js',
  'dist/js/sliderm.js',
  'dist/js/sliderm-effects.js',
  'dist/js/sliderm-lightbox.js',
  'dist/css/sliderm-lightbox.css',
  'dist/css/sliderm.css',
];
const commands = [
  process.env.CHROME,
  'google-chrome',
  'google-chrome-stable',
  'chromium',
  'chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'sliderm-'));
let browser = null;
let isFinished = false;

const finish = (message, code) => {
  if (isFinished) {
    return;
  }
  isFinished = true;
  console.log(message);
  const exit = () => {
    fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
    process.exit(code);
  };
  if (browser && browser.pid && browser.exitCode === null) {
    browser.on('exit', exit);
    browser.kill();
  } else {
    exit();
  }
};

const server = http.createServer((request, response) => {
  if (request.method === 'POST') {
    let report = '';
    request.on('data', (data) => {
      report += data;
    });
    request.on('end', () => {
      response.end();
      finish(report, /^DONE: \d+ passed, 0 failed$/m.test(report) ? 0 : 1);
    });
    return;
  }
  const file = files.find((name) => request.url === `/${name}`);
  if (!file) {
    response.statusCode = 404;
    response.end();
    return;
  }
  response.setHeader('content-type', types[path.extname(file)]);
  response.end(fs.readFileSync(path.join(root, file)));
});

const launch = () => {
  if (commands.length === 0) {
    finish('Chrome or Chromium is not found. Set the environment variable CHROME.', 1);
    return;
  }
  browser = spawn(
    commands.shift(),
    [
      '--headless=new',
      '--no-first-run',
      '--touch-events=enabled',
      '--enable-unsafe-swiftshader',
      '--window-size=1300,900',
      `--user-data-dir=${profile}`,
      ...(process.env.CHROME_FLAGS || '').split(' ').filter(Boolean),
      `http://127.0.0.1:${server.address().port}/tests/browser/index.html`,
    ],
    { stdio: 'ignore' },
  );
  browser.on('error', launch);
  browser.on('exit', () => finish('The browser has stopped without a result.', 1));
};

server.listen(0, '127.0.0.1', launch);
setTimeout(() => finish('There is no result after 3 minutes.', 1), 180000);
