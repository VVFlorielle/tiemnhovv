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
runBuild(path.join(rootDir, 'apps', 'florielle'), 'V&V Florielle (/hoa/)');
runBuild(path.join(rootDir, 'apps', 'anvat'), 'Quán Ăn Vặt VV (/an-vat/)');

fs.rmSync(unifiedDist, { recursive: true, force: true });
fs.mkdirSync(unifiedDist, { recursive: true });

// 1. Copy Gateway at root /
copyDir(path.join(rootDir, 'apps', 'gateway', 'dist'), unifiedDist);

// 2. Copy V&V Florielle at /hoa/
copyDir(path.join(rootDir, 'apps', 'florielle', 'dist'), path.join(unifiedDist, 'hoa'));

// 3. Copy Quán Ăn Vặt VV at /an-vat/
copyDir(path.join(rootDir, 'apps', 'anvat', 'dist'), path.join(unifiedDist, 'an-vat'));

// 4. Unified Cloudflare Pages _redirects & _headers
fs.writeFileSync(
  path.join(unifiedDist, '_redirects'),
  [
    '/hoa /hoa/ 301',
    '/hoa/* /hoa/index.html 200',
    '/an-vat /an-vat/ 301',
    '/an-vat/* /an-vat/index.html 200',
    '/* /index.html 200',
  ].join('\n') + '\n',
  'utf8'
);

fs.writeFileSync(
  path.join(unifiedDist, '_headers'),
  [
    '/hoa/VVFlorielle.apk',
    '  Content-Type: application/vnd.android.package-archive',
    '  Content-Disposition: attachment; filename="VVFlorielle.apk"',
    '',
    '/hoa/download/*',
    '  Content-Type: application/vnd.android.package-archive',
    '  Content-Disposition: attachment',
  ].join('\n') + '\n',
  'utf8'
);

console.log(`\n✓ Unified production build ready at: ${unifiedDist}`);
