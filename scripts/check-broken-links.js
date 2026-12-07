#!/usr/bin/env node
/**
 * Broken Link Monitoring Script
 *
 * Scans the marketing site for broken internal links and reports them.
 * Can be run as a cron job or CI gate.
 *
 * Usage:
 *   node scripts/check-broken-links.js [--site-dir <path>]
 *
 * Exits 0 if no broken links, 1 if broken links found.
 */

const fs = require('fs');
const path = require('path');
const http = require('http');
const https = require('https');

const SCRIPT_DIR = path.dirname(__filename);
const SITE_DIR = path.resolve(SCRIPT_DIR, '../_site');
const REPORT_FILE = path.resolve(SCRIPT_DIR, '../broken-links-report.json');

let brokenCount = 0;
let checkedCount = 0;
const brokenLinks = [];
const checkedLinks = new Set();

// Regex to find href attributes
const HREF_REGEX = /href=["']([^"']+)["']/gi;

function isInternalLink(href) {
  // Skip external URLs, anchors, mailto, tel, javascript
  if (href.startsWith('http://') || href.startsWith('https://')) return false;
  if (href.startsWith('#')) return false;
  if (href.startsWith('mailto:')) return false;
  if (href.startsWith('tel:')) return false;
  if (href.startsWith('javascript:')) return false;
  return true;
}

function resolveLink(href, fromFile) {
  const fromDir = path.dirname(fromFile);
  let resolved = path.resolve(fromDir, href);
  // Normalize: remove trailing slash, add index.html for directories
  if (fs.existsSync(resolved) && fs.statSync(resolved).isDirectory()) {
    resolved = path.join(resolved, 'index.html');
  } else if (!resolved.endsWith('.html') && !resolved.includes('.')) {
    resolved = resolved + '.html';
    const alt = resolved.replace('.html', '/index.html');
    if (fs.existsSync(alt)) resolved = alt;
  }
  return resolved;
}

function checkLink(href, fromFile) {
  if (!isInternalLink(href)) return;
  if (checkedLinks.has(href)) return;
  checkedLinks.add(href);

  checkedCount++;

  const resolved = resolveLink(href, fromFile);
  if (!fs.existsSync(resolved)) {
    brokenCount++;
    brokenLinks.push({
      link: href,
      from: path.relative(SITE_DIR, fromFile),
      resolved: resolved,
      error: 'File not found'
    });
  }
}

function scanFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    let match;
    while ((match = HREF_REGEX.exec(content)) !== null) {
      checkLink(match[1], filePath);
    }
  } catch (e) {
    // Skip files that can't be read
  }
}

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!entry.name.startsWith('.') && entry.name !== 'node_modules') {
        walk(fullPath);
      }
    } else if (entry.name.endsWith('.html')) {
      scanFile(fullPath);
    }
  }
}

function main() {
  console.log('Scanning for broken internal links...');

  if (!fs.existsSync(SITE_DIR)) {
    console.error('Site directory not found: ' + SITE_DIR);
    console.error('Run jekyll build first.');
    process.exit(1);
  }

  walk(SITE_DIR);

  // Write report
  const report = {
    generatedAt: new Date().toISOString(),
    checkedLinks: checkedCount,
    brokenLinks: brokenCount,
    links: brokenLinks
  };
  fs.writeFileSync(REPORT_FILE, JSON.stringify(report, null, 2), 'utf-8');

  if (brokenCount > 0) {
    console.error('BROKEN LINKS FOUND: ' + brokenCount);
    brokenLinks.forEach(function (l) {
      console.error('  ! ' + l.from + ' -> ' + l.link + ' (' + l.error + ')');
    });
    console.error('');
    console.error('Report saved to: ' + REPORT_FILE);
    process.exit(1);
  } else {
    console.log('All ' + checkedCount + ' internal links are valid.');
    process.exit(0);
  }
}

main();
