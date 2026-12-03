import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function walkFiles(dir, exts) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(p, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      out.push(p);
    }
  }
  return out;
}

function prefixStaticAssets(appDir, prefix, foldersRegex) {
  const regex = new RegExp(`(['"\`])\\/(${foldersRegex})`, 'g');
  const files = [
    ...walkFiles(path.join(appDir, 'src'), ['.ts', '.tsx']),
    path.join(appDir, 'index.html'),
  ];

  let changedCount = 0;
  for (const file of files) {
    if (!fs.existsSync(file)) continue;
    const orig = fs.readFileSync(file, 'utf8');
    // Skip lines mentioning customDomain fallback only? No: prefix only matches exact public assets!
    const next = orig.replace(regex, (m, q, rest) => {
      if (rest.startsWith('tiem-hoa/') || rest.startsWith('bummi/') || rest.startsWith('tiem-an-vat/') || rest.startsWith('hoa/') || rest.startsWith('an-vat/')) return m;
      return `${q}${prefix}/${rest}`;
    });
    if (next !== orig) {
      fs.writeFileSync(file, next, 'utf8');
      changedCount++;
    }
  }
  return changedCount;
}

function patchRouting(appDir, prefix) {
  // 1. StoreContext.tsx
  const scPath = path.join(appDir, 'src', 'context', 'StoreContext.tsx');
  let sc = fs.readFileSync(scPath, 'utf8');
  if (!sc.includes("from '../utils/basePath'")) {
    sc = sc.replace(
      /import \{/,
      "import { stripAppBase, withAppBase, resolveAppAssetUrl } from '../utils/basePath';\nimport {"
    );
  }
  sc = sc.replaceAll('const rawPath = window.location.pathname;', 'const rawPath = stripAppBase(window.location.pathname);');
  sc = sc.replace(
    /if \(window\.location\.pathname !== targetPath\) \{\r?\n\s*if \(mode === 'replace'\) \{\r?\n\s*window\.history\.replaceState\(\{ view, cat, productId: prod\?\.id, cart, adminTab \}, '', targetPath\);\r?\n\s*\} else \{\r?\n\s*window\.history\.pushState\(\{ view, cat, productId: prod\?\.id, cart, adminTab \}, '', targetPath\);\r?\n\s*\}\r?\n\s*\}/,
    `const fullTargetPath = withAppBase(targetPath);\n    if (window.location.pathname !== fullTargetPath) {\n      if (mode === 'replace') {\n        window.history.replaceState({ view, cat, productId: prod?.id, cart, adminTab }, '', fullTargetPath);\n      } else {\n        window.history.pushState({ view, cat, productId: prod?.id, cart, adminTab }, '', fullTargetPath);\n      }\n    }`
  );
  // Normalize cached product/category/settings asset paths on initial load if old cached data lacked prefix
  sc = sc.replace(
    'if (isComplete) return filtered;',
    'if (isComplete) return filtered.map((p: FlowerProduct) => ({ ...p, imageUrl: resolveAppAssetUrl(p.imageUrl) }));'
  );
  sc = sc.replace(
    'return parsed.filter((c: FlowerCategory) => c.id !== \'all\');',
    'return parsed.filter((c: FlowerCategory) => c.id !== \'all\').map((c: FlowerCategory) => ({ ...c, imageUrl: resolveAppAssetUrl(c.imageUrl), bannerUrl: resolveAppAssetUrl(c.bannerUrl) }));'
  );
  fs.writeFileSync(scPath, sc, 'utf8');

  // 2. AdminPortal.tsx & OwnerPortal.tsx
  for (const page of ['AdminPortal.tsx', 'OwnerPortal.tsx']) {
    const p = path.join(appDir, 'src', 'pages', page);
    let txt = fs.readFileSync(p, 'utf8');
    if (!txt.includes("from '../utils/basePath'")) {
      txt = "import { stripAppBase } from '../utils/basePath';\n" + txt;
    }
    txt = txt.replaceAll('const rawPath = window.location.pathname;', 'const rawPath = stripAppBase(window.location.pathname);');
    fs.writeFileSync(p, txt, 'utf8');
  }

  // 3. ManagementHeader.tsx
  const mhPath = path.join(appDir, 'src', 'components', 'management', 'ManagementHeader.tsx');
  let mh = fs.readFileSync(mhPath, 'utf8');
  if (!mh.includes('basePath')) {
    mh = "import { withAppBase } from '../../utils/basePath';\n" + mh;
  }
  mh = mh.replace(
    /window\.history\.replaceState\(([^,]+), '', (isOwner \? '\/owner' : '\/admin')\);/,
    "window.history.replaceState($1, '', withAppBase($2));"
  );
  fs.writeFileSync(mhPath, mh, 'utf8');

  // 4. manifest.json
  const mfPath = path.join(appDir, 'public', 'manifest.json');
  if (fs.existsSync(mfPath)) {
    let mf = fs.readFileSync(mfPath, 'utf8');
    mf = mf.replaceAll('"start_url": "/"', `"start_url": "${prefix}/"`);
    mf = mf.replaceAll('"scope": "/"', `"scope": "${prefix}/"`);
    mf = mf.replaceAll('"/logo-vvflorielle-square.', `"${prefix}/logo-vvflorielle-square.`);
    fs.writeFileSync(mfPath, mf, 'utf8');
  }
}

const florChanged = prefixStaticAssets(
  path.join(rootDir, 'apps', 'florielle'),
  '/tiem-hoa',
  'products\\/|categories\\/|reviews\\/|blog\\/|icons\\/|images\\/|download\\/|logo-vvflorielle-|logo\\.png|manifest\\.json|og-banner\\.|VVFlorielle\\.apk'
);
const anvatChanged = prefixStaticAssets(
  path.join(rootDir, 'apps', 'anvat'),
  '/bummi',
  'icons\\/|images\\/|logo-vvflorielle-|logo\\.png|manifest\\.json|og-banner\\.'
);

patchRouting(path.join(rootDir, 'apps', 'florielle'), '/tiem-hoa');
patchRouting(path.join(rootDir, 'apps', 'anvat'), '/bummi');

console.log(`Configured subpaths cleanly! Prefixed files: florielle=${florChanged}, anvat=${anvatChanged}`);
