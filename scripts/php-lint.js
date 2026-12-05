'use strict';

const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const src = path.resolve(__dirname, '..', 'src');
const SKIP = new Set(['.git', 'node_modules', 'vendor']);

function collect(dir, out) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(entry.name)) continue;

    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collect(p, out);
      continue;
    }
    if (entry.name.endsWith('.php')) {
      out.push(p);
      continue;
    }
  }
  return out;
}

let failed = 0;
for (const file of collect(src, [])) {
  const r = spawnSync('php', ['-l', file], { encoding: 'utf8' });
  if (r.status !== 0) {
    failed++;
    process.stderr.write(r.stdout + r.stderr);
  }
}
console.log(failed ? `${failed} file(s) failed.` : 'No syntax errors.');
process.exit(failed ? 1 : 0);
