// Generates placeholder portrait + share-image assets (a monogram card, no photo) so the
// site doesn't use a real photo of anyone else. Replace with scripts/build-images.mjs output
// (two real photos: pic1.jpeg + pic.png) whenever an actual portrait is available.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const OUT = 'public/assets';
mkdirSync(OUT, { recursive: true });

const portraitSvg = (w, h) => `<svg width="${w}" height="${h}" viewBox="0 0 600 860" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="glow" cx="50%" cy="32%" r="75%">
      <stop offset="0%" stop-color="#7a0f24"/>
      <stop offset="55%" stop-color="#2a0610"/>
      <stop offset="100%" stop-color="#07070a"/>
    </radialGradient>
    <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ff3d5a" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#ff3d5a" stop-opacity="0.08"/>
    </linearGradient>
  </defs>
  <rect width="600" height="860" fill="url(#glow)"/>
  <circle cx="300" cy="360" r="212" fill="none" stroke="url(#ring)" stroke-width="3" opacity="0.65"/>
  <circle cx="300" cy="360" r="172" fill="none" stroke="#ffffff" stroke-opacity="0.08" stroke-width="1"/>
  <text x="300" y="400" text-anchor="middle" font-family="Impact, 'Arial Narrow', sans-serif" font-size="210" fill="#f4f1ec" letter-spacing="4">IK</text>
  <text x="300" y="468" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="22" fill="#ff3d5a" letter-spacing="9">FRONTEND DEVELOPER</text>
  <text x="300" y="503" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-weight="600" font-size="15" fill="#a7a6ad" letter-spacing="3">REACT.JS &#183; NEXT.JS &#183; TYPESCRIPT</text>
</svg>`;

for (const w of [420, 720, 1100]) {
  const h = Math.round((w * 860) / 600);
  await sharp(Buffer.from(portraitSvg(w, h))).webp({ quality: 92 }).toFile(`${OUT}/portrait-${w}.webp`);
}

await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#07070a' } })
  .composite([
    {
      input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <defs><radialGradient id="g" cx="78%" cy="45%" r="45%"><stop offset="0" stop-color="#e5132b" stop-opacity="0.4"/><stop offset="1" stop-color="#e5132b" stop-opacity="0"/></radialGradient></defs>
        <rect width="1200" height="630" fill="url(#g)"/>
      </svg>`),
    },
    {
      input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <text x="72" y="300" font-family="Impact, 'Arial Narrow', sans-serif" font-size="124" fill="#f4f1ec" letter-spacing="4">IPSITA</text>
        <text x="78" y="352" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="26" fill="#ff3d5a" letter-spacing="16">THE SERIES</text>
        <text x="78" y="420" font-family="Helvetica, Arial, sans-serif" font-weight="600" font-size="18" fill="#a7a6ad" letter-spacing="3">FRONTEND DEVELOPER &#8226; REACT.JS / NEXT.JS &#8226; TYPESCRIPT</text>
      </svg>`),
    },
  ])
  .jpeg({ quality: 85 })
  .toFile(`${OUT}/og-image.jpg`);

console.log('placeholder images built');
