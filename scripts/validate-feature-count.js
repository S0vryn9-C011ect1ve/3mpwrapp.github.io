#!/usr/bin/env node
/**
 * Feature Count Validation Script
 *
 * Compares the app's feature registry (3mpwrapp-work/docs/FEATURE_STATUS.json)
 * against marketing site feature count claims to prevent drift.
 *
 * Usage:
 *   node scripts/validate-feature-count.js [--fix]
 *
 * Exits 0 if all counts match, 1 if drift detected.
 */

const fs = require('fs');
const path = require('path');

// Resolve paths relative to this script's location
const SCRIPT_DIR = path.dirname(__filename);
const APP_FEATURE_STATUS = path.resolve(SCRIPT_DIR, '../../3mpwrapp-work/docs/FEATURE_STATUS.json');
const MARKETING_SITE_DIR = path.resolve(SCRIPT_DIR, '..');

// Patterns that indicate a feature count claim
const FEATURE_COUNT_PATTERNS = [
  /(\d+)\s*features?/gi,
  /All\s+(\d+)\s+features?/gi,
  /(\d+)\s+Feature[s]?/gi,
];

let driftFound = false;
const errors = [];

function readAppFeatureCount() {
  try {
    const data = JSON.parse(fs.readFileSync(APP_FEATURE_STATUS, 'utf-8'));
    return data.summary?.totalFeatures || data.features?.length || 0;
  } catch (e) {
    console.error('Could not read app feature status:', e);
    return 0;
  }
}

function countFeaturesInFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const counts = [];
  for (const pattern of FEATURE_COUNT_PATTERNS) {
    let match;
    while ((match = pattern.exec(content)) !== null) {
      counts.push(parseInt(match[1], 10));
    }
  }
  return counts;
}

function scanMarketingSite() {
  const findings = new Map();

  function walk(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!entry.name.startsWith('.') && entry.name !== 'node_modules' && entry.name !== '_site' && entry.name !== '_deploy') {
          walk(fullPath);
        }
      } else if (entry.name.endsWith('.md') || entry.name.endsWith('.html')) {
        const counts = countFeaturesInFile(fullPath);
        if (counts.length > 0) {
          findings.set(fullPath, counts);
        }
      }
    }
  }

  walk(MARKETING_SITE_DIR);
  return findings;
}

function main() {
  const appCount = readAppFeatureCount();
  console.log(`App feature registry: ${appCount} features`);
  console.log('');

  const findings = scanMarketingSite();

  if (findings.size === 0) {
    console.log('No feature count claims found in marketing site.');
    process.exit(0);
  }

  for (const [file, counts] of findings) {
    const mismatched = counts.filter((c) => c !== appCount);
    if (mismatched.length > 0) {
      driftFound = true;
      errors.push(`${file}: claims ${counts.join(', ')} feature(s), app registry has ${appCount}`);
    }
  }

  if (driftFound) {
    console.error('');
    console.error('FEATURE COUNT DRIFT DETECTED:');
    errors.forEach((e) => console.error(`  ! ${e}`));
    console.error('');
    console.error(`App registry has ${appCount} features. Marketing site claims differ.`);
    process.exit(1);
  } else {
    console.log(`All marketing site feature count claims match app registry (${appCount} features).`);
    process.exit(0);
  }
}

main();
