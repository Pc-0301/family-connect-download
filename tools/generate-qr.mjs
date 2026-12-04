// Build-time script: generates the real QR code SVG for the GitHub Pages website.
// Usage (from the tools folder): npm install && npm run qr
import QRCode from 'qrcode';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const SITE_URL = 'https://pc-0301.github.io/family-connect-download/';
const here = dirname(fileURLToPath(import.meta.url));
const outFile = join(here, '..', 'assets', 'qr-code.svg');

const svg = await QRCode.toString(SITE_URL, {
  type: 'svg',
  errorCorrectionLevel: 'M',
  margin: 4,            // quiet zone required for reliable scanning
  color: { dark: '#111111', light: '#FFFFFF' },
});

await writeFile(outFile, svg, 'utf8');
console.log(`QR code written to ${outFile} for ${SITE_URL}`);

// Large PNG copy for printing and presentation slides.
const pngFile = join(here, '..', 'assets', 'qr-code.png');
await QRCode.toFile(pngFile, SITE_URL, {
  errorCorrectionLevel: 'M',
  margin: 4,
  scale: 20,
  color: { dark: '#111111', light: '#FFFFFF' },
});
console.log(`QR PNG written to ${pngFile}`);
