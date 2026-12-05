/**
 * DeskRhythm · local preview server (optional)
 *
 * Why it exists: browsers only allow system notifications, PWA installation
 * and service workers on a "secure context" — https, or http://localhost.
 * Double-clicking index.html (file://) runs the entire product; it just can't
 * have those three things. This serves the folder over http://127.0.0.1 so you
 * can see the full experience.
 *
 *   node serve.cjs           → http://127.0.0.1:8848
 *   PORT=9000 node serve.cjs → custom port
 *
 * It is a static file server. No data leaves this machine.
 */
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const PORT = Number(process.env.PORT || 8848);
const HOST = '127.0.0.1';
const ROOT = __dirname;
const ENTRY = 'index.html';
const START_URL = `http://${HOST}:${PORT}/${ENTRY}`;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.md': 'text/plain; charset=utf-8',
  '.bat': 'text/plain; charset=utf-8'
};

function send(res, code, type, body) {
  res.writeHead(code, {
    'Content-Type': type,
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  res.end(body);
}

const server = http.createServer((req, res) => {
  let pathname;
  try {
    pathname = decodeURIComponent((req.url || '/').split('?')[0].split('#')[0]);
  } catch (e) {
    return send(res, 400, 'text/plain; charset=utf-8', '400 Bad Request');
  }

  const rel = pathname === '/' ? ENTRY : pathname.replace(/^\/+/, '');
  const target = path.resolve(ROOT, rel);

  if (target !== ROOT && !target.startsWith(ROOT + path.sep)) {
    return send(res, 403, 'text/plain; charset=utf-8', '403 Forbidden');
  }

  fs.stat(target, (err, stat) => {
    if (err || !stat.isFile()) {
      return send(res, 404, 'text/plain; charset=utf-8', '404 Not Found: ' + pathname);
    }
    fs.readFile(target, (readErr, buf) => {
      if (readErr) return send(res, 500, 'text/plain; charset=utf-8', '500 Read Error');
      const type = MIME[path.extname(target).toLowerCase()] || 'application/octet-stream';
      return send(res, 200, type, buf);
    });
  });
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`\nPort ${PORT} is already in use. Try: set PORT=8899 && node serve.cjs\n`);
    exec(`start "" "${START_URL}"`, () => {});
    return;
  }
  console.error('\nCould not start the local server:', err.message, '\n');
});

server.listen(PORT, HOST, () => {
  const line = '─'.repeat(60);
  console.log(line);
  console.log('  DeskRhythm · local preview server is running');
  console.log('  ' + START_URL);
  console.log('  Enabled here: system notifications / PWA install / offline cache');
  console.log('  Stop: Ctrl + C');
  console.log(line);

  const opener =
    process.env.NO_OPEN ? '' :
    process.platform === 'win32' ? `start "" "${START_URL}"` :
    process.platform === 'darwin' ? `open "${START_URL}"` :
    `xdg-open "${START_URL}"`;
  if (opener) exec(opener, () => { /* opening the browser is best-effort */ });
});
