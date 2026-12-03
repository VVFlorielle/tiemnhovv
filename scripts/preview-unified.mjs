import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '..', 'dist');
const port = Number(process.env.PORT || 5180);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.apk': 'application/vnd.android.package-archive',
  '.woff2': 'font/woff2',
};

function sendFile(res, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
    'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600',
  });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer((req, res) => {
  const urlObj = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const reqPath = decodeURIComponent(urlObj.pathname);

  // Redirect legacy & bare subpaths cleanly
  if (reqPath === '/hoa' || reqPath.startsWith('/hoa/')) {
    const rest = reqPath.replace(/^\/hoa/, '');
    res.writeHead(301, { Location: `/tiem-hoa${rest || '/'}${urlObj.search}` });
    res.end();
    return;
  }
  if (reqPath === '/tiem-an-vat' || reqPath.startsWith('/tiem-an-vat/')) {
    const rest = reqPath.replace(/^\/tiem-an-vat/, '');
    res.writeHead(301, { Location: `/bummi${rest || '/'}${urlObj.search}` });
    res.end();
    return;
  }
  if (reqPath === '/an-vat' || reqPath.startsWith('/an-vat/')) {
    const rest = reqPath.replace(/^\/an-vat/, '');
    res.writeHead(301, { Location: `/bummi${rest || '/'}${urlObj.search}` });
    res.end();
    return;
  }
  if (reqPath === '/tiem-hoa' || reqPath === '/bummi') {
    res.writeHead(301, { Location: `${reqPath}/${urlObj.search}` });
    res.end();
    return;
  }

  // Try direct static file match inside dist/
  const safePath = path.normalize(reqPath).replace(/^(\.\.(\/|\\|$))+/, '');
  let targetFile = path.join(distDir, safePath === '/' ? 'index.html' : safePath);

  if (fs.existsSync(targetFile) && fs.statSync(targetFile).isDirectory()) {
    targetFile = path.join(targetFile, 'index.html');
  }

  if (fs.existsSync(targetFile) && fs.statSync(targetFile).isFile()) {
    sendFile(res, targetFile);
    return;
  }

  // SPA fallback matching Cloudflare Pages _redirects rules
  if (reqPath.startsWith('/tiem-hoa/')) {
    sendFile(res, path.join(distDir, 'tiem-hoa', 'index.html'));
    return;
  }
  if (reqPath.startsWith('/bummi/')) {
    sendFile(res, path.join(distDir, 'bummi', 'index.html'));
    return;
  }

  sendFile(res, path.join(distDir, 'index.html'));
});

server.listen(port, '0.0.0.0', () => {
  console.log(`  ➜  Unified Gateway:     http://localhost:${port}/`);
  console.log(`  ➜  V&V Florielle:       http://localhost:${port}/tiem-hoa/`);
  console.log(`  ➜  Bummi:               http://localhost:${port}/bummi/`);
});
