import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';

const knownBrowser = path.join(homedir(), '.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell');
const executablePath = process.env.CHROME_BIN || (existsSync(knownBrowser) ? knownBrowser : undefined);
const args = ['--headless', '--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu', '--hide-scrollbars'];
if (process.argv.includes('--output')) args.push('--screenshot=' + process.argv[process.argv.indexOf('--output') + 1]);
if (process.argv.includes('--url')) args.push(process.argv[process.argv.indexOf('--url') + 1]);
if (executablePath) {
  const browser = spawn(executablePath, args, { stdio: 'inherit' });
  browser.on('exit', code => process.exit(code || 0));
} else {
  console.error('Set CHROME_BIN or run npx playwright install chromium first.');
  process.exit(1);
}
