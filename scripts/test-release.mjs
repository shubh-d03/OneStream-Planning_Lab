import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { dirname, extname, join, relative, resolve, sep } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { course } from '../content/course-settings.js';
import { readRoute } from '../src/routes.js';

const source = fileURLToPath(new URL('../', import.meta.url));
const worker = await readFile(join(source, 'sw.js'), 'utf8');
const webFiles = [...worker.matchAll(/^  '([A-Za-z0-9/_.-]+)',\r?$/gm)].map(([, path]) => path);
const releaseFiles = [...webFiles, 'sw.js', 'scripts/serve.mjs', 'START_HERE.txt', 'START_LAB.cmd'];
const bundled = new Set(releaseFiles);
const packagePath = process.env.LAB_PACKAGE_DIR;

test('the v1.0 release allowlist covers local runtime imports and links', async () => {
  assert.equal(course.version, '1.0');
  assert.equal(releaseFiles.length, bundled.size);
  assert.equal(readRoute('#/components').type, 'missing');
  for (const license of ['inter-OFL.txt', 'jetbrains-mono-OFL.txt']) {
    assert(bundled.has('assets/fonts/' + license), 'Missing font license ' + license);
  }
  const logo = await readFile(join(source, 'assets/brand/bisp-logo.png'));
  assert.equal(createHash('sha256').update(logo).digest('hex'),
    'c65b5b300221c1c228c1bfccbe2a5c5f08146567832e3e841f805f3cc0497ead');
  const linkedAssets = new Set();
  for (const file of webFiles.filter(file => ['.css', '.html', '.js'].includes(extname(file)))) {
    const content = await readFile(join(source, file), 'utf8');
    const from = dirname(join(source, file));
    const links = [];
    if (file.endsWith('.html')) {
      links.push(...[...content.matchAll(/\b(?:href|src)="([^"]+)"/g)].map(([, path]) => path));
      links.push(...[...content.matchAll(/import\('([^']+)'\)/g)].map(([, path]) => path));
    } else if (file.endsWith('.css')) {
      links.push(...[...content.matchAll(/url\(["']?(\.\.?\/[^"')]+)["']?\)/g)].map(([, path]) => path));
    } else {
      links.push(...[...content.matchAll(/from\s+['"](\.\.?\/[^'"]+)['"]/g)].map(([, path]) => path));
      for (const [, path] of content.matchAll(/['"](\.\/(?:assets|guides)\/[^'"]+)['"]/g)) {
        links.push('/' + path.slice(2));
      }
    }
    for (const path of links) {
      if (/^https?:/.test(path)) continue;
      const [target, fragment] = path.split('#');
      if (target) {
        const local = relative(source, target.startsWith('/') ? join(source, target.slice(1)) : resolve(from, target)).split(sep).join('/');
        assert(bundled.has(local), file + ' refers to missing ' + local);
        if (local.startsWith('assets/')) linkedAssets.add(local);
      }
      if (fragment?.startsWith('/')) assert.notEqual(readRoute('#' + fragment).type, 'missing', file + ' ' + path);
    }
  }
  for (const file of webFiles.filter(file => file.startsWith('assets/') && !file.endsWith('.txt'))) {
    assert(linkedAssets.has(file), 'Unused release asset ' + file);
  }
});

test('the extracted distribution matches the allowlist byte for byte', { skip: !packagePath }, async () => {
  async function list(directory) {
    const entries = await readdir(directory, { withFileTypes: true });
    return (await Promise.all(entries.map(entry => {
      const path = join(directory, entry.name);
      return entry.isDirectory() ? list(path) : relative(packagePath, path).split(sep).join('/');
    }))).flat();
  }
  assert.deepEqual((await list(packagePath)).sort(), [...bundled].sort());
  for (const file of releaseFiles) assert.deepEqual(await readFile(join(packagePath, file)), await readFile(join(source, file)), file);
});
