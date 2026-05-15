const fs = require('fs');
const path = require('path');

const src = __dirname;
const dist = path.join(__dirname, 'dist');

if (!fs.existsSync(dist)) fs.mkdirSync(dist, { recursive: true });

const exts = new Set(['.html', '.css', '.js', '.ico', '.png', '.jpg', '.jpeg', '.svg', '.webp', '.txt', '.webmanifest']);
const skip = new Set(['build.js']);

const files = fs.readdirSync(src).filter(f => {
  if (skip.has(f)) return false;
  const ext = path.extname(f).toLowerCase();
  return exts.has(ext);
});

files.forEach(f => {
  fs.copyFileSync(path.join(src, f), path.join(dist, f));
  console.log(`  copied: ${f}`);
});

console.log(`\nBuild complete — ${files.length} file(s) -> dist/`);
