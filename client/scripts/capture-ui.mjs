// Isolated local UI verification. Requires an installed Chrome on Windows.
import { spawn } from 'node:child_process';
import { mkdtemp, writeFile, mkdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

const target = process.argv[2] || 'http://127.0.0.1:5173/';
const workspace = process.argv.includes('--workspace');
const interactions = process.argv.includes('--interactions');
if (workspace && new URL(target).port !== '5174') throw new Error('Workspace checks require the isolated fixture server on 5174.');
if (!['127.0.0.1', 'localhost'].includes(new URL(target).hostname)) {
  throw new Error('This script only checks local development pages.');
}
const profile = await mkdtemp(path.join(tmpdir(), 'resumelint-review-'));
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new', '--no-first-run', '--no-default-browser-check',
  '--remote-debugging-port=9333', '--disable-gpu', '--user-data-dir=' + profile, 'about:blank',
], { windowsHide: true, stdio: 'ignore' });
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
let ws;
try {
  let pages;
  for (let attempt = 0; attempt < 40; attempt++) {
    try { pages = await (await fetch('http://127.0.0.1:9333/json')).json(); break; } catch { await pause(250); }
  }
  if (!pages) throw new Error('Isolated browser did not start.');
  ws = new WebSocket(pages.find(page => page.type === 'page').webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.addEventListener('open', resolve); ws.addEventListener('error', reject); });
  let id = 0;
  const pending = new Map();
  ws.addEventListener('message', event => {
    const message = JSON.parse(event.data);
    if (pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message)); else resolve(message.result);
    }
  });
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const next = ++id; pending.set(next, { resolve, reject });
    ws.send(JSON.stringify({ id: next, method, params }));
  });
  await send('Page.enable');
  const errors = [];
  await send('Runtime.enable');
  ws.addEventListener('message', event => {
    const message = JSON.parse(event.data);
    if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text);
  });
  const output = path.resolve('../screenshots');
  await mkdir(output, { recursive: true });
  const routes = interactions ? ['/app/resumeanalyzer', '/app/coverlettergenerator', '/app/projectbulletgenerator', '/app/jobfitanalyzer', '/app/coverlettergenerator?state=error'] : workspace ? ['/app/dashboard', '/app/resumeanalyzer', '/app/coverlettergenerator', '/app/projectbulletgenerator', '/app/jobfitanalyzer', '/app/usage', '/app/pricing', '/app/dashboard?state=error', '/app/usage?state=empty'] : [''];
  for (const route of routes) {
  for (const width of interactions ? [1440, 390] : [1440, 768, 390]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 1000, deviceScaleFactor: 1, mobile: width < 768 });
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: process.argv.includes('--light') ? 'light' : 'dark' }, { name: 'prefers-reduced-motion', value: 'reduce' }] });
    await send('Page.navigate', { url: route ? new URL(route, target).href : target });
    await pause(2000);
    for (let attempt = 0; attempt < 30; attempt++) {
      const ready = await send('Runtime.evaluate', { expression: "!!document.querySelector('h1')", returnByValue: true });
      if (ready.result.value || errors.length) break;
      await pause(500);
    }
    if (interactions) {
      await send('Runtime.evaluate', { expression: `document.querySelectorAll('input[type=text], textarea').forEach(el => {
        const prototype = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(prototype, 'value').set.call(el, 'React developer building accessible applications');
        el.dispatchEvent(new Event('input', { bubbles: true }));
      });
      const upload = document.querySelector('input[type=file]');
      if (upload) {
        const transfer = new DataTransfer();
        transfer.items.add(new File(['invalid'], 'invalid.txt', { type: 'text/plain' }));
        upload.files = transfer.files;
        upload.dispatchEvent(new Event('change', { bubbles: true }));
      }` });
      await pause(100);
      const uploadValidation = await send('Runtime.evaluate', { expression: "!document.querySelector('input[type=file]') || document.body.textContent.includes('Choose a PDF file smaller than 5 MB.')", returnByValue: true });
      if (!uploadValidation.result.value) throw new Error('Upload validation did not appear');
      await send('Runtime.evaluate', { expression: `const input = document.querySelector('input[type=file]');
        if (input) {
          const data = new DataTransfer();
          data.items.add(new File(['%PDF-1.4 fixture'], 'resume.pdf', { type: 'application/pdf' }));
          input.files = data.files;
          input.dispatchEvent(new Event('change', { bubbles: true }));
        }` });
      await pause(150);
      const enabled = await send('Runtime.evaluate', { expression: "!![...document.querySelectorAll('main button')].find(el => /Generate|Analyze Resume|Run Analysis/.test(el.textContent) && !el.disabled)", returnByValue: true });
      if (!enabled.result.value) throw new Error('Valid form did not enable submission');
      await send('Runtime.evaluate', { expression: "[...document.querySelectorAll('main button')].find(el => /Generate|Analyze Resume|Run Analysis/.test(el.textContent) && !el.disabled).click()" });
      await pause(300);
      const result = await send('Runtime.evaluate', { expression: "!!document.querySelector('.prose') || document.body.textContent.includes('Executive Summary') || document.body.textContent.includes('Match Score') || !!document.querySelector('.error-banner')", returnByValue: true });
      if (!result.result.value) throw new Error('No result or error feedback after submission');
      console.log('Interaction passed:', route, width);
    }
    const measured = await send('Runtime.evaluate', { expression: `JSON.stringify({
      width: innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      headings: [...document.querySelectorAll('h1')].map(el => el.textContent),
      overflowing: [...document.querySelectorAll('main *')].filter(el => el.getBoundingClientRect().right > innerWidth + 1 && getComputedStyle(el).position !== 'absolute').slice(0,8).map(el => el.tagName + '.' + el.className)
    })`, returnByValue: true });
    console.log(route || 'home', width, measured.result.value);
    const metrics = JSON.parse(measured.result.value);
    if (!metrics.headings.length) throw new Error('Page did not render: ' + errors.join('\n'));
    if (metrics.documentWidth > width) throw new Error('Horizontal overflow on ' + route);
    const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
    const slug = (route ? route.replace('/app/', '').replace('?state=', '-') : 'home') + (interactions ? '-result' : '') + (process.argv.includes('--light') ? '-light' : '');
    await writeFile(path.join(output, 'ui-' + slug + '-' + width + '.png'), Buffer.from(shot.data, 'base64'));
    if (width === 390 && !workspace) {
      await send('Runtime.evaluate', { expression: "document.querySelector('button[aria-controls=mobile-navigation]')?.click()" });
      const menu = await send('Runtime.evaluate', { expression: "!!document.querySelector('#mobile-navigation')", returnByValue: true });
      console.log('Mobile menu opens:', menu.result.value);
    }
    if (width === 390 && workspace) {
      await send('Runtime.evaluate', { expression: "const menu = document.querySelector('button[aria-controls=workspace-navigation]'); menu.focus(); menu.click();" });
      await pause(50);
      const open = await send('Runtime.evaluate', { expression: "document.querySelector('button[aria-controls=workspace-navigation]').getAttribute('aria-expanded')", returnByValue: true });
      if (open.result.value !== 'true') throw new Error('Workspace drawer did not open');
      await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
      await pause(50);
      const closed = await send('Runtime.evaluate', { expression: "document.querySelector('button[aria-controls=workspace-navigation]').getAttribute('aria-expanded')", returnByValue: true });
      if (closed.result.value !== 'false') throw new Error('Escape did not close workspace drawer');
    }
  }
  }
  console.log('Runtime errors:', errors);
  if (errors.length) throw new Error(errors.join('\n'));
  await send('Browser.close');
} finally {
  ws?.close();
  chrome.kill();
}
