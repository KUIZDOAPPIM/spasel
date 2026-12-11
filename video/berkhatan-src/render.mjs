// Pemapar: node render.mjs <output.mp4> [--stills dir t1,t2,...] [--fps 30]
// Melukis scene.html bingkai demi bingkai dan menyalurkannya ke ffmpeg.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const out = args[0];
const fps = Number(args[args.indexOf('--fps') + 1]) || 30;
const stillsIdx = args.indexOf('--stills');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
await page.goto('file://' + path.join(here, 'scene.html'));
await page.evaluate(() => window.ready);

const grab = async (t, type = 'jpeg') => {
  const url = await page.evaluate(([t, type]) => {
    window.render(t);
    return document.getElementById('c').toDataURL(type === 'png' ? 'image/png' : 'image/jpeg', 0.95);
  }, [t, type]);
  return Buffer.from(url.split(',')[1], 'base64');
};

if (stillsIdx >= 0) {
  const dir = args[stillsIdx + 1];
  mkdirSync(dir, { recursive: true });
  for (const t of args[stillsIdx + 2].split(',').map(Number)) {
    writeFileSync(path.join(dir, `t${String(t).padStart(6, '0')}.png`), await grab(t, 'png'));
  }
  await browser.close();
  process.exit(0);
}

// Sari kata SRT
const subs = await page.evaluate(() => window.SUBS);
const ts = s => {
  const ms = Math.round(s * 1000), h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60,
    sec = Math.floor(ms / 1000) % 60, r = ms % 1000;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')},${String(r).padStart(3, '0')}`;
};
writeFileSync(out.replace(/\.mp4$/, '.srt'),
  subs.map((s, i) => `${i + 1}\n${ts(s[0])} --> ${ts(s[1])}\n${s[2]}\n`).join('\n'));

const duration = await page.evaluate(() => window.DURATION);
const frames = Math.round(duration * fps);
const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(fps), '-i', '-',
  '-c:v', 'libx264', '-preset', 'medium', '-crf', '12', '-pix_fmt', 'yuv420p', out + '.noaudio.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] });
for (let f = 0; f < frames; f++) {
  const buf = await grab(f / fps);
  if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  if (f % 300 === 0) console.log(`bingkai ${f}/${frames}`);
}
ff.stdin.end();
await new Promise(r => ff.on('close', r));
await browser.close();
console.log('siap:', out + '.noaudio.mp4');
