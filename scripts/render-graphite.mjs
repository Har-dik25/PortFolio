// A field of graphite ellipsoids. Render projected ellipses with a depth buffer,
// soft box lighting and depth of field, then encode one seamless, silent loop.
import sharp from "sharp";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { fileURLToPath } from "node:url";
const output = fileURLToPath(new URL("../public/figures/", import.meta.url));
const width = 1600,
  height = 950;
const count = width * height;
const zBuffer = new Float32Array(count),
  film = new Float32Array(count);
const { sin, cos, sqrt, abs, min, max, PI } = Math;
const clamp = (v) => max(0, min(1, v));
const format = { width, height, channels: 3 };
function render(t) {
  zBuffer.fill(-100);
  film.fill(0);
  for (let row = -48; row < 11; row++) {
    const depth = 15 - row;
    const pitch = 1220 / depth;
    for (let col = -Math.ceil(900 / pitch); col < Math.ceil(900 / pitch); col++) {
      const x = col + (row & 1) * 0.5 + row * 0.24;
      const v = (x * pitch) / width;
      if (abs(v) > 0.62) continue;
      const rise =
        0.53 * sin(x * 0.49 + row * 0.48 + t) +
        0.44 * cos(row * 0.69 - x * 0.13 - t) +
        0.28 * sin(row * 0.31 + x * 0.21 + t * 2);
      const tilt =
        0.38 * sin(x * 0.32 + row * 0.15 + t) + 0.29 * sin(0.45 * row - 0.28 * x - t) + 0.18;
      const cy = height * 0.084 + (4.4 - rise) * pitch + v * 45;
      const cx = width * 0.5 + x * pitch;
      const c = cos(tilt),
        s = sin(tilt);
      const length = pitch * (1.21 + 0.16 * cos(row * 0.21 + col * 0.14 + t));
      const radius = pitch * (0.467 + 0.028 * sin(col * 0.21 + row * 0.41));
      const side = Math.ceil(abs(length * s) + radius);
      const top = Math.ceil(abs(length * c) + radius);
      const il = 1 / length,
        ir = 1 / radius;
      const fade = clamp((row + 40) / 22) * clamp((11 - row) / 7);
      const key = 0.5 + 0.5 * sin(row * 0.75 + x * 0.26 - t * 2);
      const softness = 0.5 + 0.5 * cos(row * 0.5 - x * 0.24 + t);
      const light = (0.65 + 0.45 * softness + 0.8 * key ** 4) * fade;
      const left = max(0, Math.floor(cx - side)),
        right = min(width, Math.ceil(cx + side));
      const bottom = min(height, Math.ceil(cy + top));
      for (let y = max(0, Math.floor(cy - top)); y < bottom; y++) {
        const dy = cy - y;
        let a = ((left - cx) * c - dy * s) * ir,
          b = ((left - cx) * s + dy * c) * il;
        for (let px = left; px < right; px++, a += c * ir, b += s * il) {
          const f = 1 - a * a - b * b;
          if (f <= 0) continue;
          const z = sqrt(f);
          const near = row + 0.54 * z + 0.22 * b;
          const k = y * width + px;
          if (zBuffer[k] >= near) continue;
          zBuffer[k] = near;
          const nx = a * c + 0.39 * b * s,
            ny = -a * s + 0.39 * b * c;
          const inv = 1 / sqrt(nx * nx + ny * ny + 0.69 * f);
          const rim = 1 - 0.83 * z * inv;
          const l = clamp((ny * 0.85 - nx * 0.46 - 0.35 * z) * inv);
          const strip = clamp((ny * 0.67 - nx * 0.69 + z * 0.22) * inv);
          const ambient = clamp(0.45 + 0.48 * b - 0.12 * a);
          const ao = ambient * ambient;
          const glint = strip * strip * strip * strip;
          film[k] =
            light * ao * (9 + 25 * l + 48 * l * l + 34 * glint * glint + rim * rim * 48) + fade * 3;
        }
      }
    }
  }
}
async function frame(t) {
  render(t);
  const data = Buffer.allocUnsafe(count * 3);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const k = y * width + x;
      const v = film[k];
      const spot = 0.52 + 0.65 * clamp(1 - abs(x / width - 0.31 - 0.24 * cos(t)) * 0.95);
      const w = v * spot;
      data[k * 3] = min(255, w * 0.716 + 1);
      data[k * 3 + 1] = min(255, w * 0.914 + 3);
      data[k * 3 + 2] = min(255, w * 1.1 + 6);
    }
  }
  const blur = await sharp(data, { raw: format })
    .resize(400)
    .blur(1.8)
    .raw()
    .toBuffer({ resolveWithObject: true });
  const soft = await sharp(blur.data, { raw: blur.info })
    .resize(width, height, { fit: "fill" })
    .raw()
    .toBuffer();
  const out = Buffer.allocUnsafe(count * 3);
  for (let i = 0; i < count; i++) {
    const coc = clamp((abs(zBuffer[i] + 0.8) - 1.7) * 0.156);
    const mix = coc * coc * (3 - 2 * coc);
    for (let c = 3 * i; c < 3 * i + 3; c++) out[c] = data[c] * (1 - mix) + mix * soft[c] + 0.5;
  }
  return sharp(out, { raw: format });
}
const first = await frame(0);
await first.webp({ quality: 94 }).toFile(output + "graphite.webp");
if (process.env.FFMPEG_PATH) {
  const enc = spawn(
    process.env.FFMPEG_PATH,
    [
      "-hide_banner",
      "-loglevel",
      "error",
      "-y",
      "-f",
      "image2pipe",
      "-r",
      "24",
      "-c:v",
      "mjpeg",
      "-i",
      "pipe:0",
      "-an",
      "-c:v",
      "libvpx-vp9",
      "-pix_fmt",
      "yuv420p",
      "-b:v",
      "0",
      "-crf",
      "28",
      "-deadline",
      "realtime",
      "-cpu-used",
      "5",
      "-threads",
      "4",
      output + "graphite.webm",
    ],
    { stdio: ["pipe", "ignore", "inherit"], windowsHide: true },
  );
  const done = once(enc, "close");
  for (let n = 0; n < 288; n++) {
    const still = await frame((n * 2 * PI) / 288);
    if (!enc.stdin.write(await still.jpeg({ quality: 94 }).toBuffer()))
      await once(enc.stdin, "drain");
    if (n % 48 === 0) console.log(n, "/ 288");
  }
  enc.stdin.end();
  if ((await done)[0] !== 0) throw Error("Encoding the background failed");
}
