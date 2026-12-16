#!/usr/bin/env node
/**
 * WHATSNEW FEED GATE — blocks two bug classes at commit time (added 2026-12-15):
 *   1. Duplicate entry ids (rendered twice / shadowed updates)
 *   2. Abstract Emporium references (strict ecosystem separation — NEVER on 3mpwrapp)
 * Also validates required fields so a malformed feed can't blank /whats-new/.
 * Usage: node scripts/validate-whatsnew.mjs [path-to-json]
 *   (defaults to assets/data/whatsnew-2026.json)
 */
import { readFileSync } from 'node:fs';

const file = process.argv[2] || 'assets/data/whatsnew-2026.json';
const errors = [];

let data;
try {
  data = JSON.parse(readFileSync(file, 'utf-8'));
} catch (err) {
  console.error(`✗ WHATSNEW GATE: ${file} is not valid JSON: ${err.message}`);
  process.exit(1);
}

const entries = Array.isArray(data) ? data : data.entries;
if (!Array.isArray(entries)) {
  console.error('✗ WHATSNEW GATE: no entries array found');
  process.exit(1);
}

// 1. duplicate ids
const seen = new Map();
for (const e of entries) {
  const id = e && e.id;
  if (!id) { errors.push('entry missing id'); continue; }
  seen.set(id, (seen.get(id) || 0) + 1);
}
for (const [id, n] of seen) {
  if (n > 1) errors.push(`duplicate id ×${n}: ${id} (keep one, fix date/ordering)`);
}

// 2. Abstract Emporium tokens — strict separation, zero tolerance
const AE = /[Aa]bstract\s*[Ee]mporium|abstractemporium/i;
const raw = readFileSync(file, 'utf-8');
if (AE.test(raw)) {
  for (const e of entries) {
    const blob = JSON.stringify(e);
    if (AE.test(blob)) errors.push(`AE reference in entry ${e.id || '(no id)'}`);
  }
  // also catch AE outside entries (metadata etc.)
  if (!errors.some((x) => x.startsWith('AE reference')) || JSON.stringify(data).length !== raw.length) {
    // fall through — the raw test above is authoritative
  }
  if (!errors.some((x) => x.startsWith('AE reference'))) errors.push('AE reference present outside entries');
}

// 3. required fields
for (const e of entries) {
  for (const f of ['id', 'title', 'date', 'summary']) {
    if (!e[f]) errors.push(`entry ${e.id || '?'} missing required field: ${f}`);
  }
}

if (errors.length) {
  console.error(`✗ WHATSNEW GATE FAILED — ${errors.length} problem(s):`);
  for (const err of errors.slice(0, 20)) console.error('  -', err);
  process.exit(1);
}

console.log(`✓ WHATSNEW GATE — HEALTHY: ${entries.length} entries, unique ids, no Abstract Emporium references`);
