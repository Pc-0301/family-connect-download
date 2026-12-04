// Verifies that the QR code decodes to the website URL.
// Usage (from the tools folder): npm run verify-qr
import QRCode from 'qrcode';
import jsQR from 'jsqr';
import { PNG } from 'pngjs';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const SITE_URL = 'https://pc-0301.github.io/family-connect-download/';
const MARGIN = 4;
const here = dirname(fileURLToPath(import.meta.url));
const svgFile = join(here, '..', 'assets', 'qr-code.svg');

// 1) Render the same QR settings to a PNG and decode it with jsQR.
const pngBuffer = await QRCode.toBuffer(SITE_URL, {
  type: 'png', errorCorrectionLevel: 'M', margin: MARGIN, scale: 12,
  color: { dark: '#111111', light: '#FFFFFF' },
});
const png = PNG.sync.read(pngBuffer);
const decoded = jsQR(new Uint8ClampedArray(png.data), png.width, png.height);
const pngOk = Boolean(decoded) && decoded.data === SITE_URL;
console.log(`PNG decode: ${pngOk ? 'OK' : 'FAILED'} -> ${decoded ? decoded.data : 'no QR found'}`);

// 2) Rebuild the dark-module set from the committed SVG path and compare with the QR matrix.
const { modules } = QRCode.create(SITE_URL, { errorCorrectionLevel: 'M' });
const size = modules.size;
const expected = new Set();
for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) if (modules.get(r, c)) expected.add(`${r},${c}`);

const svg = await readFile(svgFile, 'utf8');
const d = (svg.match(/<path stroke="[^"]*" d="([^"]+)"/) || [])[1] || '';
const actual = new Set();
let x = 0, y = 0;
for (const [, cmd, args] of d.matchAll(/([Mhmv])([^Mhmv]*)/g)) {
  const n = args.trim().split(/[\s,]+/).filter(Boolean).map(Number);
  if (cmd === 'M') { x = n[0]; y = n[1]; }
  else if (cmd === 'm') { x += n[0]; y += n[1] ?? 0; }
  else if (cmd === 'h') { for (let i = 0; i < n[0]; i++) actual.add(`${Math.floor(y) - MARGIN},${x + i - MARGIN}`); x += n[0]; }
  else if (cmd === 'v') { for (let i = 0; i < n[0]; i++) actual.add(`${Math.floor(y + i) - MARGIN},${x - MARGIN}`); y += n[0]; }
}
const svgOk = actual.size === expected.size && [...expected].every((k) => actual.has(k));
console.log(`SVG module check: ${svgOk ? 'OK' : 'MISMATCH'} (svg dark modules ${actual.size}, expected ${expected.size}, matrix ${size}x${size})`);

if (!pngOk || !svgOk) process.exit(1);
