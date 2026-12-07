#!/usr/bin/env node
/**
 * CRLF to LF Normalization Script
 *
 * Converts all CRLF line endings to LF across the marketing site.
 *
 * Usage:
 *   node scripts/normalize-line-endings.js [--check]
 *
 * With --check, only reports files with CRLF without modifying.
 */

const fs = require('fs');
const path = require('path');

const SCRIPT_DIR = path.dirname(__filename);
const MARKETING_SITE_DIR = path.resolve(SCRIPT_DIR, '..');

let crlfCount = 0;
let fixedCount = 0;
const checkOnly = process.argv.includes('--check');
const modified = [];

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (
        !entry.name.startsWith('.') &&
        entry.name !== 'node_modules' &&
        entry.name !== '_site' &&
        entry.name !== '_deploy' &&
        entry.name !== '.jekyll-cache' &&
        entry.name !== '.sass-cache' &&
        entry.name !== '.bundle'
      ) {
        walk(fullPath);
      }
    } else if (
      entry.name.endsWith('.md') ||
      entry.name.endsWith('.html') ||
      entry.name.endsWith('.js') ||
      entry.name.endsWith('.json') ||
      entry.name.endsWith('.yml') ||
      entry.name.endsWith('.yaml') ||
      entry.name.endsWith('.toml') ||
      entry.name.endsWith('.css') ||
      entry.name.endsWith('.liquid')
    ) {
      const content = fs.readFileSync(fullPath, 'utf-8');
      if (content.includes('\r\n')) {
        crlfCount++;
        if (!checkOnly) {
          const normalized = content.replace(/\r\n/g, '\n');
          fs.writeFileSync(fullPath, normalized, 'utf-8');
          fixedCount++;
          modified.push(fullPath);
        }
      }
    }
  }
}

walk(MARKETING_SITE_DIR);

if (checkOnly) {
  console.log(`Files with CRLF line endings: ${crlfCount}`);
  if (crlfCount > 0) {
    process.exit(1);
  }
} else {
  console.log(`CRLF files found: ${crlfCount}`);
  console.log(`Files normalized to LF: ${fixedCount}`);
  if (modified.length > 0) {
    console.log('');
    console.log('Modified files:');
    modified.forEach((f) => console.log('  ' + f));
  }
}
