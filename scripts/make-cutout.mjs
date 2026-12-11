// Generates pic.png (a same-framing cutout with an alpha channel) from pic1.jpeg
// by keying out the near-white studio background. Used once to prep a real photo
// for scripts/build-images.mjs, which expects pic1.jpeg + pic.png.
import sharp from 'sharp';

const SRC = 'pic1.jpeg';
const T0 = 22; // distance-from-white below this => fully transparent
const T1 = 60; // distance-from-white above this => fully opaque
const EDGE_MARGIN = 6; // kill JPEG border artifacts right at the image bounds

const { data, info } = await sharp(SRC).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width, height, channels } = info;
const out = Buffer.alloc(width * height * 4);

for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const i = y * width + x;
    const r = data[i * channels];
    const g = data[i * channels + 1];
    const b = data[i * channels + 2];
    const dr = 255 - r;
    const dg = 255 - g;
    const db = 255 - b;
    const dist = Math.sqrt(dr * dr + dg * dg + db * db);
    let a = ((dist - T0) / (T1 - T0)) * 255;
    if (a < 0) a = 0;
    if (a > 255) a = 255;
    if (x < EDGE_MARGIN || y < EDGE_MARGIN || x >= width - EDGE_MARGIN || y >= height - EDGE_MARGIN) a = 0;

    // De-spill: undo the white-background contamination baked into semi-transparent
    // edge pixels (pixel = fg*alpha + white*(1-alpha)) so hair edges don't glow white.
    const an = a / 255;
    let fr = r;
    let fg = g;
    let fb = b;
    if (an > 0.02 && an < 0.98) {
      fr = (r - 255 * (1 - an)) / an;
      fg = (g - 255 * (1 - an)) / an;
      fb = (b - 255 * (1 - an)) / an;
      fr = Math.max(0, Math.min(255, fr));
      fg = Math.max(0, Math.min(255, fg));
      fb = Math.max(0, Math.min(255, fb));
    }

    out[i * 4] = Math.round(fr);
    out[i * 4 + 1] = Math.round(fg);
    out[i * 4 + 2] = Math.round(fb);
    out[i * 4 + 3] = Math.round(a);
  }
}

await sharp(out, { raw: { width, height, channels: 4 } }).png().toFile('pic.png');
console.log('pic.png written', width, height);
