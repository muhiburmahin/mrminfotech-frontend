#!/usr/bin/env node

/**
 * @file lint-design-tokens.mjs
 * @description Build-pipeline linter enforcing the Editorial Engineering Studio single light theme WCAG AA contrast.
 */

function getLuminance(hex) {
  const clean = hex.replace('#', '').toLowerCase();
  const r = parseInt(clean.substring(0, 2), 16) / 255;
  const g = parseInt(clean.substring(2, 4), 16) / 255;
  const b = parseInt(clean.substring(4, 6), 16) / 255;
  const toLinear = (c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function getContrastRatio(fg, bg) {
  const l1 = getLuminance(fg);
  const l2 = getLuminance(bg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

const PAIRS = [
  { name: 'Ink on Warm Paper', fg: '#0A1628', bg: '#F7F5F0', min: 4.5 },
  { name: 'Ink on Surface', fg: '#0A1628', bg: '#FFFFFF', min: 4.5 },
  { name: 'Muted on Warm Paper', fg: '#5B6779', bg: '#F7F5F0', min: 4.5 },
  { name: 'Primary CTA (White on Blue)', fg: '#FFFFFF', bg: '#2563EB', min: 4.5 },
  { name: 'Night Panel (Paper on Night)', fg: '#F7F5F0', bg: '#071426', min: 4.5 },
];

console.log(`\n🔍 [Editorial Design System Linter] Validating Single Light Theme Tokens:`);

let failures = 0;
for (const pair of PAIRS) {
  const ratio = getContrastRatio(pair.fg, pair.bg);
  const pass = ratio >= pair.min;
  console.log(`   ${pass ? '✅ PASS' : '❌ FAIL'} | ${pair.name}: ${pair.fg} on ${pair.bg} => ${ratio.toFixed(2)}:1 (Min ${pair.min}:1)`);
  if (!pass) failures++;
}

if (failures > 0) {
  console.error(`\n❌ [FAILED]: ${failures} pair(s) failed WCAG AA contrast!`);
  process.exit(1);
}

console.log(`\n✅ [Editorial Light Theme Verified]: All contrast pairs pass WCAG AA!\n`);
process.exit(0);
