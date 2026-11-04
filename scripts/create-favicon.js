/* eslint-disable @typescript-eslint/no-require-imports */
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

function createIco(pngBuffers) {
  // pngBuffers: array of { width, height, buffer }
  const count = pngBuffers.length;
  const headerSize = 6;
  const entrySize = 16;
  let offset = headerSize + entrySize * count;

  const header = Buffer.alloc(headerSize);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // icon type (1 = icon)
  header.writeUInt16LE(count, 4); // count of images

  const entries = [];
  for (const img of pngBuffers) {
    const entry = Buffer.alloc(entrySize);
    entry.writeUInt8(img.width >= 256 ? 0 : img.width, 0);
    entry.writeUInt8(img.height >= 256 ? 0 : img.height, 1);
    entry.writeUInt8(0, 2); // color palette count
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // color planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(img.buffer.length, 8); // image data size
    entry.writeUInt32LE(offset, 12); // image data offset
    entries.push(entry);
    offset += img.buffer.length;
  }

  return Buffer.concat([header, ...entries, ...pngBuffers.map((p) => p.buffer)]);
}

async function run() {
  const publicDir = path.join(process.cwd(), 'public');
  const appDir = path.join(process.cwd(), 'src', 'app');

  const size = 512;
  const rx = 100;
  const svgBg = Buffer.from(
    `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="${size - 12}" height="${size - 12}" rx="${rx}" fill="#ffffff" stroke="#e2e8f0" stroke-width="8"/>
    </svg>`
  );

  // Extract the core IPEWO stylized mark (y: 74 to 1407, x: 136 to 2334)
  const markBuf = await sharp(path.join(publicDir, 'ipewo-logo.webp'))
    .extract({ left: 136, top: 74, width: 2198, height: 1333 })
    .resize(440, 440, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
    .toBuffer();

  // Composite the master 512x512 image
  const master512Buf = await sharp(svgBg)
    .composite([{ input: markBuf, gravity: 'center' }])
    .png()
    .toBuffer();

  console.log('Generated master 512x512 icon');

  // Generate PNG sizes
  const sizes = [512, 192, 180, 48, 32, 16];
  const rendered = {};

  for (const s of sizes) {
    rendered[s] = await sharp(master512Buf)
      .resize(s, s, {
        fit: 'contain',
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      })
      .png()
      .toBuffer();
  }

  // Write PNG files to public/
  fs.writeFileSync(path.join(publicDir, 'android-chrome-512x512.png'), rendered[512]);
  fs.writeFileSync(path.join(publicDir, 'icon-512.png'), rendered[512]);
  fs.writeFileSync(path.join(publicDir, 'android-chrome-192x192.png'), rendered[192]);
  fs.writeFileSync(path.join(publicDir, 'icon.png'), rendered[192]);
  fs.writeFileSync(path.join(publicDir, 'apple-touch-icon.png'), rendered[180]);
  fs.writeFileSync(path.join(publicDir, 'favicon-48x48.png'), rendered[48]);
  fs.writeFileSync(path.join(publicDir, 'favicon-32x32.png'), rendered[32]);
  fs.writeFileSync(path.join(publicDir, 'favicon-16x16.png'), rendered[16]);

  // Write Next.js App Router files to src/app/
  fs.writeFileSync(path.join(appDir, 'icon.png'), rendered[192]);
  fs.writeFileSync(path.join(appDir, 'apple-icon.png'), rendered[180]);

  // Build standard multi-resolution ICO file (16, 32, 48)
  const icoBuf = createIco([
    { width: 16, height: 16, buffer: rendered[16] },
    { width: 32, height: 32, buffer: rendered[32] },
    { width: 48, height: 48, buffer: rendered[48] },
  ]);

  fs.writeFileSync(path.join(publicDir, 'favicon.ico'), icoBuf);
  fs.writeFileSync(path.join(appDir, 'favicon.ico'), icoBuf);
  console.log('Generated favicon.ico (16, 32, 48)');

  // Generate scalable SVG favicon with embedded high-res master
  const b64Master = rendered[512].toString('base64');
  const svgFavicon = `<svg width="512" height="512" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
  <image width="512" height="512" href="data:image/png;base64,${b64Master}"/>
</svg>`;
  fs.writeFileSync(path.join(publicDir, 'favicon.svg'), svgFavicon, 'utf8');
  console.log('Generated favicon.svg');

  // Generate site.webmanifest
  const webmanifest = {
    name: 'IPEWO - Central Air Conditioning & Air Filters',
    short_name: 'IPEWO',
    icons: [
      {
        src: '/android-chrome-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/android-chrome-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
    theme_color: '#031375',
    background_color: '#ffffff',
    display: 'standalone',
  };
  fs.writeFileSync(
    path.join(publicDir, 'site.webmanifest'),
    JSON.stringify(webmanifest, null, 2),
    'utf8'
  );
  console.log('Generated site.webmanifest');

  console.log('All favicon assets created successfully!');
}

run().catch((err) => {
  console.error('Error generating favicons:', err);
  process.exit(1);
});
