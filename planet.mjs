// Render the print texture once, so the browser only paints a single image.
import sharp from "sharp";
let svg =
  '<svg width="1600" height="1600" viewBox="-200 -200 400 400" xmlns="http://www.w3.org/2000/svg" fill="#007BA7">';
for (let j = -65; j <= 65; j++)
  for (let i = -65; i <= 65; i++) {
    const x = 3.2 * (i + (j % 2) * 0.5),
      y = 3.2 * j,
      r = Math.hypot(x, y) / 198;
    if (r > 1) continue;
    const z = Math.sqrt(1 - r * r),
      lat = (y * 0.86 + x * 0.36) / 198 + 0.25 * z;
    const bands =
      Math.sin(19 * lat + 2 * Math.sin(6 * lat) + 0.5 * Math.sin(x / 44)) +
      0.45 * Math.sin(43 * lat + z * 3);
    const light = 0.73 + (-x - y) / 560 + 0.18 * z + 0.21 * bands;
    const size = Math.min(
      2.42,
      Math.max(0.27, 1.96 * light) + 0.5 * Math.pow(r, 18),
    );
    svg +=
      '<circle cx="' +
      x.toFixed(2) +
      '" cy="' +
      y.toFixed(2) +
      '" r="' +
      size.toFixed(2) +
      '"/>';
  }
await sharp(Buffer.from(svg + "</svg>"))
  .webp({ lossless: true })
  .toFile("public/planet.webp");
