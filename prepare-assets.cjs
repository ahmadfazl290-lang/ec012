// Build static files from the root-level files uploaded through GitHub's web UI.
// No packages, network access, or student data are involved.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const names = [
  "_headers",
  "apple-touch-icon.png",
  "icon-192.png",
  "icon-512.png",
  "icon-maskable-512.png",
  "index.html",
  "manifest.webmanifest",
  "sw.js"
];
const root = __dirname;
const output = path.join(root, 'ec012-deploy-assets');
for (const name of names) {
  const source = path.join(root, name);
  if (!fs.existsSync(source) || !fs.statSync(source).isFile() || !fs.statSync(source).size) {
    throw new Error('Missing or empty GitHub root file: ' + name + '. Upload every file from the ZIP at repository root.');
  }
}
// Only the generated output folder is replaced. Never publish the Worker or config as assets.
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
for (const name of names) fs.copyFileSync(path.join(root, name), path.join(output, name));
console.log('SUCCESS: ec012-deploy-assets prepared (' + names.length + ' files).');
