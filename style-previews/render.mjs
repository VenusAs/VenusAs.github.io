import { spawn } from 'node:child_process';
import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const imageDir = path.join(root, 'images');
await mkdir(imageDir, { recursive: true });
const executable = process.env.CHROME_BIN || '/home/venus/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell';
const browser = spawn(executable, [
  '--headless', '--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu',
  '--hide-scrollbars', '--remote-debugging-port=9222', '--remote-allow-origins=*',
  '--user-data-dir=/tmp/style-atlas-preview-browser', 'about:blank',
], { stdio: 'ignore' });

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
let pages;
for (let attempt = 0; attempt < 50; attempt++) {
  try {
    pages = await (await fetch('http://127.0.0.1:9222/json')).json();
    if (pages.length) break;
  } catch {}
  await delay(100);
}
if (!pages?.length) {
  browser.kill();
  throw new Error('Could not connect to Chromium');
}
const socket = new WebSocket(pages.find(page => page.type === 'page').webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  socket.addEventListener('open', resolve, { once: true });
  socket.addEventListener('error', reject, { once: true });
});
let requestId = 0;
const pending = new Map();
socket.addEventListener('message', event => {
  const message = JSON.parse(event.data);
  if (!message.id || !pending.has(message.id)) return;
  const { resolve, reject } = pending.get(message.id);
  pending.delete(message.id);
  message.error ? reject(message.error) : resolve(message.result);
});
function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++requestId;
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
}

try {
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440, height: 980, deviceScaleFactor: 1, mobile: false,
  });
  const baseUrl = pathToFileURL(path.join(root, 'index.html')).href;
  const ids = [
    ...Array.from({ length: 10 }, (_, i) => `web-${String(i + 1).padStart(2, '0')}`),
    ...'ABCDEFGHIJ'.split('').map(id => `gh-${id}`),
  ];
  for (const id of ids) {
    await send('Page.navigate', { url: `${baseUrl}?preview=${id}` });
    await delay(400);
    const screenshot = await send('Page.captureScreenshot', { format: 'png' });
    const outputName = id.startsWith('web-') ? `${id}.png` : `github-${id.slice(3)}.png`;
    await writeFile(path.join(imageDir, outputName), Buffer.from(screenshot.data, 'base64'));
    const diagnostics = await send('Runtime.evaluate', {
      expression: `JSON.stringify({title:document.title,poster:document.querySelector('.poster')?.className,children:[...document.querySelectorAll('.poster .hero, .poster h1, .poster .navlinks')].map(el=>({tag:el.tagName,class:el.className,text:el.textContent.trim(),display:getComputedStyle(el).display,color:getComputedStyle(el).color,box:JSON.stringify(el.getBoundingClientRect()),overflow:el.scrollWidth>el.clientWidth||el.scrollHeight>el.clientHeight}))})`,
      returnByValue: true,
    });
    console.log(outputName, diagnostics.result.value);
  }
} finally {
  socket.close();
  browser.kill();
}
