// @ts-check
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Paths and fingerprints from the resolved privacy incident.
const retiredPaths = [
  "foto.jpeg",
  "projects/clients.jpg",
  "projects/dashboard.jpg",
  "projects/foro-hub.png",
  "projects/item.jpg",
  "projects/orders.jpg",
  "projects/products.jpg",
  "projects/profesor-musica.png",
  "projects/store.jpg",
];
const retiredDigests = new Set([
  "016ed4f1dbc739cb79450e06afeca6253cd3e56f9b5a7a18bcde603e7776495d",
  "2e1f852605ab67ed1716ef227bafb593efb6da4950a72bf3629702a42d87d21e",
  "3544eafb739602be4d0d4944ca226736533be43a68d38cc4ed1654ae0ace3c15",
  "457d334dba5790e473c9073cecda0cb6b12ea16ddf449c185380f1a60f9e3137",
  "4c8fde360f83b72622c93d321623a23972d9efdd359724532f2bd0b52a7a4098",
  "4e158aec9136abcef92e6410f4681b5ce72f2eaf3b271cd0d6c2ef43977f270f",
  "64810a8a55bf54309fe32fc82a5a189aa3064976db33b00697a1e9dc990c0084",
  "b92665b08a5f182248a79e60bfe420b0417709291255703e009994d064669573",
  "e7495b2518f2247bfe8557705f0201dcfdeb0fea94edf881949e8d947fd509f6",
]);
const quarantine = 'assets/legacy-projects';
const textFile = /\.(?:astro|css|html|js|json|jsx|map|mjs|md|mdx|svg|ts|tsx|txt|xml)$/i;
const escapeRegExp = (/** @type {string} */ value) => value.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&');
const retiredReference = new RegExp(
  '(?:^|[^\\w.-])(?:' + retiredPaths.map(escapeRegExp).join('|') + ')(?![\\w./-])',
  'i',
);

/** @param {URL} root @param {boolean} allowLocalQuarantine */
function validateDirectory(root, allowLocalQuarantine) {
  const directory = fileURLToPath(root);
  const fail = () => {
    throw new Error('A retired privacy asset or reference was detected. Remove it before building.');
  };

  /** @param {string} folder @param {string} parent */
  function scan(folder, parent) {
    for (const entry of readdirSync(folder, { withFileTypes: true })) {
      const relativePath = parent + entry.name.toLowerCase();
      if (allowLocalQuarantine && relativePath === quarantine && entry.isDirectory()) continue;
      if (retiredPaths.includes(relativePath) || entry.isSymbolicLink()) fail();

      const file = join(folder, entry.name);
      if (entry.isDirectory()) {
        scan(file, relativePath + '/');
        continue;
      }
      const bytes = readFileSync(file);
      const digest = createHash('sha256').update(bytes).digest('hex');
      if (retiredDigests.has(digest)) fail();

      if (textFile.test(entry.name)) {
        const content = bytes.toString('utf8');
        if (retiredReference.test(content) || /(?:^|[\\/])legacy-projects[\\/]/im.test(content)) fail();
      }
    }
  }
  scan(directory, '');
}

/** @returns {import('astro').AstroIntegration} */
export default function privacyAssets() {
  let publicDir = new URL('../public/', import.meta.url);
  let srcDir = new URL('../src/', import.meta.url);
  return {
    name: 'privacy-assets',
    hooks: {
      'astro:config:done'({ config }) {
        ({ publicDir, srcDir } = config);
      },
      'astro:build:start'() {
        validateDirectory(publicDir, false);
        validateDirectory(srcDir, true);
      },
      'astro:build:done'({ dir }) {
        validateDirectory(dir, false);
      },
    },
  };
}
