#!/usr/bin/env node
/**
 * scripts/sync-rules.mjs
 * Single Source of Truth validator for public/rules/ legal documents.
 * Ensures all markdown files are valid (never overwritten by external stubs)
 * and verifies relative link integrity in public/rules/index.html.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const rulesDir = path.join(projectRoot, 'public', 'rules');
const indexHtmlPath = path.join(rulesDir, 'index.html');

const EXPECTED_RULES = [
  'uwebly.md',
  'umessage.md',
  'velora.md',
  'velora-terms.md',
  'velora-privacy.md',
  'velora-help.md',
  'barticle-terms.md',
  'barticle-privacy.md',
  'bmdu-terms.md',
  'bmdu-privacy.md',
];

const MIN_VALID_BYTES = 300;
const FORBIDDEN_STUB_MARKER = 'data moved to https://bmdu-rules.uwebly.com/';

function main() {
  console.log('[Bmdu Rules Check] Validating Single Source of Truth in public/rules/ ...');
  let hasError = false;

  if (!fs.existsSync(rulesDir)) {
    console.error(`[ERROR] Missing rules directory: ${rulesDir}`);
    process.exitCode = 1;
    return;
  }

  for (const filename of EXPECTED_RULES) {
    const filePath = path.join(rulesDir, filename);
    if (!fs.existsSync(filePath)) {
      console.error(`[ERROR] Missing rule document: ${filename}`);
      hasError = true;
      continue;
    }

    const content = fs.readFileSync(filePath, 'utf8');
    if (content.includes(FORBIDDEN_STUB_MARKER) || Buffer.byteLength(content, 'utf8') < MIN_VALID_BYTES) {
      console.error(`[ERROR] Rule document appears to be a stub or truncated: ${filename}`);
      hasError = true;
      continue;
    }

    console.log(`[OK] Verified ${filename} (${Buffer.byteLength(content, 'utf8')} bytes)`);
  }

  if (!fs.existsSync(indexHtmlPath)) {
    console.error('[ERROR] Missing public/rules/index.html');
    hasError = true;
  } else {
    const indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
    const badRootLinks = indexHtml.match(/href=["']\/[a-z0-9_-]+\.md["']/gi) || [];
    if (badRootLinks.length > 0) {
      console.error(`[ERROR] Root-relative .md links found in rules/index.html (use ./ instead): ${badRootLinks.join(', ')}`);
      hasError = true;
    } else {
      console.log('[OK] Verified public/rules/index.html relative links');
    }
  }

  if (hasError) {
    console.error('[Bmdu Rules Check] Validation failed.');
    process.exitCode = 1;
  } else {
    console.log('[Bmdu Rules Check] All legal documents verified.');
  }
}

main();
