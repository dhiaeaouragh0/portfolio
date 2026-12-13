// Builds public/og.png, the picture shown when the portfolio link is shared.
//   node scripts/make-og.cjs
const path = require("path");
const sharp = require(process.env.SHARP || "sharp");
const root = path.join(__dirname, "..");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <radialGradient id="glow" cx="0.2" cy="0" r="0.9"><stop offset="0" stop-color="#7c3aed" stop-opacity="0.55"/><stop offset="1" stop-color="#0a0a0f" stop-opacity="0"/></radialGradient>
    <linearGradient id="name" x1="0" x2="1"><stop offset="0" stop-color="#c4b5fd"/><stop offset="1" stop-color="#e879f9"/></linearGradient>
    <linearGradient id="logo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8b5cf6"/><stop offset="1" stop-color="#6d28d9"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#0a0a0f"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <rect x="70" y="70" width="64" height="64" rx="14" fill="url(#logo)"/>
  <text x="102" y="113" text-anchor="middle" font-family="Inter" font-weight="700" font-size="26" fill="#fff">AD</text>
  <text x="70" y="250" font-family="Inter" font-weight="800" font-size="76" fill="#fff">Aouragh</text>
  <text x="70" y="335" font-family="Inter" font-weight="800" font-size="76" fill="url(#name)">Dhiaeddine</text>
  <text x="70" y="400" font-family="Inter" font-weight="500" font-size="32" fill="#d4d4d8">Développeur Full-Stack</text>
  <text x="70" y="450" font-family="Inter" font-size="24" fill="#a1a1aa">React · Node.js · MongoDB · DevOps</text>
  <text x="70" y="560" font-family="Inter" font-weight="600" font-size="22" fill="#a78bfa">portfolio.dhiae.space</text>
</svg>`;

(async () => {
  const shot = await sharp(path.join(root, "public/images/shop-riha.webp")).resize(560, 350).toBuffer();
  const frame = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="580" height="400">
    <rect x="0.5" y="0.5" width="579" height="399" rx="16" fill="#16161f" stroke="#ffffff" stroke-opacity="0.15"/>
    <circle cx="24" cy="20" r="5" fill="#ffffff" fill-opacity="0.2"/><circle cx="42" cy="20" r="5" fill="#ffffff" fill-opacity="0.2"/><circle cx="60" cy="20" r="5" fill="#ffffff" fill-opacity="0.2"/>
  </svg>`);
  await sharp(Buffer.from(svg))
    .composite([
      { input: frame, left: 600, top: 150 },
      { input: shot, left: 610, top: 190 },
    ])
    .png()
    .toFile(path.join(root, "public/og.png"));
  console.log("public/og.png written");
})();
