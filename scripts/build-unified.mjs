import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const unifiedDist = path.join(rootDir, 'dist');

function runBuild(appDir, label) {
  console.log(`\n=== Building ${label} (${appDir}) ===`);
  execSync('npx tsc -b && npx vite build', {
    cwd: appDir,
    stdio: 'inherit',
  });
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

runBuild(path.join(rootDir, 'apps', 'gateway'), 'Gateway (/)');
runBuild(path.join(rootDir, 'apps', 'florielle'), 'V&V Florielle (/tiem-hoa/)');
runBuild(path.join(rootDir, 'apps', 'anvat'), 'Quán Ăn Vặt VV (/tiem-an-vat/)');

fs.rmSync(unifiedDist, { recursive: true, force: true });
fs.mkdirSync(unifiedDist, { recursive: true });

// 1. Copy Gateway at root /
copyDir(path.join(rootDir, 'apps', 'gateway', 'dist'), unifiedDist);

// 2. Copy V&V Florielle at /tiem-hoa/
copyDir(path.join(rootDir, 'apps', 'florielle', 'dist'), path.join(unifiedDist, 'tiem-hoa'));

// 3. Copy Quán Ăn Vặt VV at /tiem-an-vat/
copyDir(path.join(rootDir, 'apps', 'anvat', 'dist'), path.join(unifiedDist, 'tiem-an-vat'));

// 4. Unified Cloudflare Pages _redirects & _headers
fs.writeFileSync(
  path.join(unifiedDist, '_redirects'),
  [
    '/tiem-hoa /tiem-hoa/ 301',
    '/tiem-hoa/* /tiem-hoa/index.html 200',
    '/tiem-an-vat /tiem-an-vat/ 301',
    '/tiem-an-vat/* /tiem-an-vat/index.html 200',
    '/hoa /tiem-hoa/ 301',
    '/hoa/* /tiem-hoa/:splat 301',
    '/an-vat /tiem-an-vat/ 301',
    '/an-vat/* /tiem-an-vat/:splat 301',
    '/* /index.html 200',
  ].join('\n') + '\n',
  'utf8'
);

fs.writeFileSync(
  path.join(unifiedDist, '_headers'),
  [
    '/tiem-hoa/VVFlorielle.apk',
    '  Content-Type: application/vnd.android.package-archive',
    '  Content-Disposition: attachment; filename="VVFlorielle.apk"',
    '',
    '/tiem-hoa/download/*',
    '  Content-Type: application/vnd.android.package-archive',
    '  Content-Disposition: attachment',
  ].join('\n') + '\n',
  'utf8'
);

console.log(`\n✓ Unified production build ready at: ${unifiedDist}`);
