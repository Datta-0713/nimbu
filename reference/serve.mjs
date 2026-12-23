#!/usr/bin/env node
// Static server for the reference mirrors kept in this folder for side-by-side comparison.
// No dependencies. Usage:  node serve.mjs [mirror-folder=casa-momo] [port=3110]
// Then open http://127.0.0.1:<port>/
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const name = process.argv[2] || 'casa-momo';
const port = Number(process.argv[3] || 3110);
const root = path.join(here, name);
const manifestFile = path.join(root, '_mirror', 'manifest.json');
if (!fs.existsSync(manifestFile)) {
  console.error(`No mirror "${name}" here. Expected ${manifestFile}`);
  process.exit(1);
}
const manifest = JSON.parse(fs.readFileSync(manifestFile, 'utf8'));
const files = manifest.files; // rel path -> { type, size }

const MIME = {
  html: 'text/html; charset=utf-8', htm: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8',
  js: 'application/javascript; charset=utf-8', mjs: 'application/javascript; charset=utf-8', json: 'application/json; charset=utf-8',
  svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', avif: 'image/avif', gif: 'image/gif',
  woff2: 'font/woff2', woff: 'font/woff', ttf: 'font/ttf', otf: 'font/otf', mp4: 'video/mp4', webm: 'video/webm', mp3: 'audio/mpeg',
  ico: 'image/x-icon', txt: 'text/plain; charset=utf-8', xml: 'application/xml; charset=utf-8',
};

function resolve(urlPath) {
  let p;
  try { p = decodeURIComponent(new URL(urlPath, 'http://x').pathname); } catch { p = String(urlPath).split('?')[0]; }
  if (p.includes('\0')) return null;
  let rel = p.replace(/^\/+/, '');
  if (rel === '' || rel.endsWith('/')) rel += 'index.html';
  const cands = [rel];
  if (!/\.[a-z0-9]{1,6}$/i.test(rel)) cands.push(rel + '.html', rel + '/index.html');
  for (const c of cands) {
    if (c.split('/').some((s) => s === '..' || s === '.')) continue;
    const meta = files[c];
    if (!meta) continue;
    const abs = path.join(root, c);
    if (abs.startsWith(root) && fs.existsSync(abs)) {
      const st = fs.statSync(abs);
      if (st.isFile()) return { abs, meta, size: st.size };
    }
  }
  return null;
}

http
  .createServer((req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, { allow: 'GET, HEAD' }); res.end(); return; }
    const hit = resolve(req.url || '/');
    if (!hit) {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end(`Not in this mirror: ${req.url}`);
      return;
    }
    const ext = (hit.abs.split('.').pop() || '').toLowerCase();
    const type = (hit.meta.type && hit.meta.type !== 'application/octet-stream' ? hit.meta.type : MIME[ext] || 'application/octet-stream').split(';')[0];
    const headers = {
      'content-type': MIME[ext] && (type === 'text/plain' || type === 'application/octet-stream') ? MIME[ext] : (type.startsWith('text/') || type.includes('json') || type.includes('javascript') ? type + '; charset=utf-8' : type),
      'content-length': hit.size,
      'cache-control': 'no-cache',
      'access-control-allow-origin': '*',
    };
    res.writeHead(200, headers);
    if (req.method === 'HEAD') { res.end(); return; }
    fs.createReadStream(hit.abs).pipe(res);
  })
  .listen(port, '127.0.0.1', () => {
    console.log(`${manifest.source} mirror "${name}" -> http://127.0.0.1:${port}/  (${manifest.counts.files} files, ${(manifest.counts.bytes / 1048576).toFixed(1)} MB)`);
  });
