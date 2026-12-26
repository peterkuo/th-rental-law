// Custom minimalist house + utility bolt icon for th-rental-law (#f5f3ec + #d9a441 on #24574d celadon).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function distToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len2 = dx * dx + dy * dy;
  if (len2 === 0) return Math.hypot(px - x1, py - y1);
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / len2));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const stroke = n * 0.042;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x + 0.5;
      const v = y + 0.5;
      // Clean gabled house outline
      const roofL = distToSegment(u, v, n * 0.18, n * 0.44, n * 0.50, n * 0.20);
      const roofR = distToSegment(u, v, n * 0.50, n * 0.20, n * 0.82, n * 0.44);
      const wallL = distToSegment(u, v, n * 0.26, n * 0.40, n * 0.26, n * 0.78);
      const wallR = distToSegment(u, v, n * 0.74, n * 0.40, n * 0.74, n * 0.78);
      const base = distToSegment(u, v, n * 0.24, n * 0.78, n * 0.76, n * 0.78);
      // Warm gold lightning bolt inside house
      const bolt1 = distToSegment(u, v, n * 0.53, n * 0.39, n * 0.43, n * 0.55);
      const bolt2 = distToSegment(u, v, n * 0.43, n * 0.55, n * 0.56, n * 0.55);
      const bolt3 = distToSegment(u, v, n * 0.56, n * 0.55, n * 0.47, n * 0.70);

      const isHouse = Math.min(roofL, roofR, wallL, wallR, base) < stroke;
      const isBolt = Math.min(bolt1, bolt2, bolt3) < stroke * 0.82;
      const color = isBolt ? 0xd9a441 : isHouse ? 0xf5f3ec : 0x24574d;
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
