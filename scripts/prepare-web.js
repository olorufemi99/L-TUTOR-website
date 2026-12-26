const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const out = path.join(root, 'www');
const excludedAtRoot = new Set([
  '.git', '.github', 'node_modules', 'www', 'android', 'scripts', 'assets'
]);
const excludedFiles = new Set([
  'package.json', 'package-lock.json', 'capacitor.config.json',
  'capacitor-assets.config.json'
]);

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

function copyDirectory(source, destination, isRoot = false) {
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    if (isRoot && excludedAtRoot.has(entry.name)) continue;
    if (entry.isFile() && excludedFiles.has(entry.name)) continue;

    const from = path.join(source, entry.name);
    const to = path.join(destination, entry.name);
    if (entry.isDirectory()) {
      fs.mkdirSync(to, { recursive: true });
      copyDirectory(from, to, false);
    } else if (entry.isFile()) {
      fs.copyFileSync(from, to);
    }
  }
}

copyDirectory(root, out, true);
const entry = path.join(out, 'index.html');
if (!fs.existsSync(entry)) {
  throw new Error('L-TUTOR bundle failed: www/index.html was not created.');
}
console.log(`Prepared L-TUTOR local app bundle: ${out}`);
console.log(`Bundled ${fs.readdirSync(out).length} top-level website items.`);
