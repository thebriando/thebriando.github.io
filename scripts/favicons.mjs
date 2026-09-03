// Generates public/favicon.ico (PNG-in-ICO) and public/apple-touch-icon.png from public/favicon.svg.
import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const svg = await readFile(new URL('../public/favicon.svg', import.meta.url));
const png32 = await sharp(svg, { density: 384 }).resize(32, 32).png().toBuffer();
const png180 = await sharp(svg, { density: 384 }).resize(180, 180).png().toBuffer();

// ICO: 6-byte header, one 16-byte directory entry, then the PNG payload.
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(1, 4); // image count
const entry = Buffer.alloc(16);
entry.writeUInt8(32, 0); // width
entry.writeUInt8(32, 1); // height
entry.writeUInt8(0, 2); // palette
entry.writeUInt8(0, 3); // reserved
entry.writeUInt16LE(1, 4); // color planes
entry.writeUInt16LE(32, 6); // bits per pixel
entry.writeUInt32LE(png32.length, 8); // payload size
entry.writeUInt32LE(6 + 16, 12); // payload offset

await writeFile(
  new URL('../public/favicon.ico', import.meta.url),
  Buffer.concat([header, entry, png32]),
);
await writeFile(new URL('../public/apple-touch-icon.png', import.meta.url), png180);
console.log('favicon.ico', png32.length, 'bytes; apple-touch-icon.png', png180.length, 'bytes');
