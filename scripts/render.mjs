// Render an orthographic poster from the same mesh and studio lighting as WebGL.
import { sculpture } from "../lib/sculpture.ts";
import sharp from "sharp";
const { sqrt, exp, abs, sin, cos, pow } = Math;
const size = 1024;
const map = Buffer.alloc(size * size * 3);
const clamp = (x) => Math.min(1, Math.max(0, x));
function studio(x, y) {
  const r = Math.min(1, Math.hypot(x, y)),
    z = sqrt(1 - r * r);
  const u = x * 2 * z,
    v = y * 2 * z,
    w = 2 * z * z - 1;
  const t = v + 0.32 * u + 0.24 * sin(u * 4 + w * 2) + 0.28 * w;
  const f = u - 0.28 * v + 0.21 * cos(v * 6 + w);
  let color = [6, 6, 17];
  const light = (k, ...rgb) => {
    color = color.map((c, i) => c + k * rgb[i]);
  };
  const beam = (v, width) => exp(-pow(v / width, 2));
  const strip = (v, width, blur) => clamp((width - abs(v)) / blur + 0.5);
  light(0.5 + 0.5 * v, 27, 26, 52);
  light(beam(t - 0.62, 0.32), 72, 76, 168);
  light(beam(t - 0.53, 0.12), 132, 138, 179);
  light(strip(t - 0.45, 0.086, 0.018), 90, 94, 110);
  light(strip(t - 0.28, 0.012, 0.01), 154, 156, 195);
  light(beam(t - 0.11, 0.105), 53, 33, 161);
  light(beam(t + 0.47, 0.28), 50, 15, 190);
  light(beam(t + 0.54, 0.082), 64, 68, 114);
  light(strip(t + 0.61, 0.024, 0.018), 119, 156, 215);
  light(beam(f - 0.73, 0.2) * clamp(0.7 - v), 0, 90, 205);
  light(strip(f - 0.79, 0.045, 0.016) * clamp(0.4 - v), 147, 190, 230);
  light(beam(f + 0.85, 0.23) * clamp(1 - v), 94, 41, 200);
  light(strip(f + 0.93, 0.04, 0.01) * clamp(0.48 - v), 172, 165, 210);
  light(beam(t + 1.05, 0.095), 76, 102, 216);
  light(strip(t + 1.1, 0.032, 0.009), 170, 170, 204);
  light(beam(z - 0.18, 0.06), 80, 64, 140);
  light(beam(z - 0.075, 0.04), 133, 168, 226);
  light(beam(z, 0.035), 93, 100, 180);
  return color.map((c) => Math.min(255, c));
}
for (let j = 0; j < size; j++)
  for (let i = 0; i < size; i++)
    map.set(studio((i * 2) / size - 1, 1 - (j * 2) / size), 3 * (j * size + i));
await sharp(map, { raw: { width: size, height: size, channels: 3 } })
  .webp({ quality: 97 })
  .toFile("public/art/studio.webp");
for (let variant = 0; variant < 3; variant++) {
  const geo = sculpture(variant);
  const {
    position: { array: p },
    normal: { array: n },
    shade: { array: s },
  } = geo.attributes;
  const W = 2400,
    idx = geo.index.array,
    data = Buffer.alloc(W * W * 4),
    depth = new Float32Array(W * W).fill(-5);
  for (let k = 0; k < idx.length; k += 3) {
    const a = idx[k] * 3,
      b = idx[k + 1] * 3,
      c = idx[k + 2] * 3;
    const ax = ((1 + p[a]) * W) / 2,
      ay = ((1 - p[a + 1]) * W) / 2,
      bx = ((1 + p[b]) * W) / 2,
      by = ((1 - p[b + 1]) * W) / 2,
      cx = ((1 + p[c]) * W) / 2,
      cy = ((1 - p[c + 1]) * W) / 2;
    const det = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy);
    if (det >= 0) continue;
    for (
      let j = Math.ceil(Math.min(ay, by, cy));
      j <= Math.max(ay, by, cy);
      j++
    )
      for (
        let i = Math.ceil(Math.min(ax, bx, cx));
        i <= Math.max(ax, bx, cx);
        i++
      ) {
        const A = ((by - cy) * (i - cx) + (cx - bx) * (j - cy)) / det,
          B = ((cy - ay) * (i - cx) + (ax - cx) * (j - cy)) / det,
          C = 1 - A - B;
        if (A < 0 || B < 0 || C < 0) continue;
        const key = j * W + i,
          z = A * p[a + 2] + B * p[b + 2] + C * p[c + 2];
        if (z <= depth[key]) continue;
        depth[key] = z;
        const norm = (d) => A * n[a + d] + B * n[b + d] + C * n[c + d];
        const x = norm(0),
          y = norm(1),
          r = 0.996 / Math.hypot(x, y, norm(2));
        const shade =
          (A * s[a / 3] + B * s[b / 3] + C * s[c / 3]) * (0.84 + 0.42 * z);
        const at =
          (Math.floor(((1 + x * r) * size) / 2) +
            Math.floor(((1 - y * r) * size) / 2) * size) *
          3;
        for (let h = 0; h < 3; h++)
          data[key * 4 + h] = Math.min(255, map[at + h] * shade);
        data[key * 4 + 3] = 255;
      }
  }
  await sharp(data, { raw: { width: W, height: W, channels: 4 } })
    .resize(1200)
    .webp({ quality: 94 })
    .toFile("public/art/form-" + variant + ".webp");
}
