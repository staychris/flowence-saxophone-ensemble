import sharp from "sharp";
import { fileURLToPath } from "node:url";

const width = 1200;
const height = 630;

const background = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="${width}" height="${height}" fill="#1F1F1A"/>
  <g fill="none" stroke="#AA8E4D" stroke-opacity=".24">
    <path d="M-20 510C220 330 340 650 585 455C780 300 850 405 1220 120"/>
    <path d="M-20 535C220 355 340 675 585 480C780 325 850 430 1220 145"/>
    <path d="M-20 560C220 380 340 700 585 505C780 350 850 455 1220 170"/>
    <path d="M-20 585C220 405 340 725 585 530C780 375 850 480 1220 195"/>
    <path d="M-20 610C220 430 340 750 585 555C780 400 850 505 1220 220"/>
  </g>
  <text x="82" y="142" fill="#D2B66F" font-family="Georgia, serif" font-size="24" letter-spacing="5">FLOWENCE SAXOPHONE ENSEMBLE</text>
  <text x="82" y="286" fill="#E5D9BB" font-family="serif" font-size="70" font-weight="600">讓記憶，</text>
  <text x="82" y="382" fill="#E5D9BB" font-family="serif" font-size="70" font-weight="600">在聲音裡流動。</text>
  <text x="82" y="462" fill="#D2B66F" font-family="Georgia, serif" font-size="30" font-style="italic">Where Memories Flow Through Sound.</text>
</svg>`);

const logo = await sharp(
  fileURLToPath(
    new URL(
      "../src/assets/brand/flowence-saxophone-ensemble_Original_logo.png",
      import.meta.url,
    ),
  ),
)
  .resize(520, 520)
  .webp({ quality: 90 })
  .toBuffer();

await sharp(background)
  .composite([{ input: logo, left: 660, top: 55 }])
  .png()
  .toFile(fileURLToPath(new URL("../public/og-image.png", import.meta.url)));
