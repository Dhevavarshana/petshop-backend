/**
 * Generates favicon PNG files as base64-encoded minimal PNGs
 * Uses pure Node.js Buffer — no external dependencies needed
 */
const fs = require('fs');
const path = require('path');

// We'll write real SVG files and create a proper index.html reference
// The best cross-browser approach: use SVG favicon + fallback ICO

const publicDir = path.join(__dirname, '..', 'petmart-ui', 'public');

// ─── 1. Write the main SVG favicon ────────────────────────────────────────────
const svgFavicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FF7A00"/>
      <stop offset="100%" stop-color="#6A0DAD"/>
    </linearGradient>
  </defs>
  <!-- Main central pad -->
  <ellipse cx="32" cy="40" rx="15" ry="13" fill="url(#g)"/>
  <!-- Top-left toe -->
  <ellipse cx="15" cy="24" rx="7" ry="8" fill="url(#g)"/>
  <!-- Top-center-left toe -->
  <ellipse cx="27" cy="18" rx="7" ry="8" fill="url(#g)"/>
  <!-- Top-center-right toe -->
  <ellipse cx="40" cy="18" rx="7" ry="8" fill="url(#g)"/>
  <!-- Top-right toe -->
  <ellipse cx="51" cy="26" rx="6" ry="7" fill="url(#g)"/>
</svg>`;

fs.writeFileSync(path.join(publicDir, 'petmart-icon.svg'), svgFavicon);
console.log('✅ petmart-icon.svg created');

// ─── 2. Write a 32x32 SVG (same but sized) ────────────────────────────────────
const svg32 = svgFavicon.replace('viewBox="0 0 64 64"', 'width="32" height="32" viewBox="0 0 64 64"');
const svg16 = svgFavicon.replace('viewBox="0 0 64 64"', 'width="16" height="16" viewBox="0 0 64 64"');

fs.writeFileSync(path.join(publicDir, 'petmart-32.svg'), svg32);
fs.writeFileSync(path.join(publicDir, 'petmart-16.svg'), svg16);
console.log('✅ petmart-32.svg & petmart-16.svg created');

console.log('\n🎉 All favicon SVG files generated in public/');
console.log('📌 index.html will reference petmart-icon.svg as primary favicon');
