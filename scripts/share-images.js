// Draws the picture that is shown when a page is shared: npm run share-images
// Run it again after you add a page or change a title in lib/site.ts.
const fs = require("node:fs");
const path = require("node:path");
// Installed together with Next.js.
const sharp = require("sharp");

require("../tests/setup");
const { PAGES, shareImageOf, shareTitleOf } = require("../lib/site.ts");

const root = path.join(__dirname, "../public");
const PHOTO = 300;

const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** Breaks a title into lines that fit next to the photo. */
const linesOf = (title, max = 22) =>
  title.split(" ").reduce((lines, word) => {
    const last = lines[lines.length - 1];
    if (last && `${last} ${word}`.length <= max) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
    return lines;
  }, []);

const pictureOf = (title) => {
  const lines = linesOf(title);
  const size = lines.length > 3 ? 54 : 62;
  const step = size * 1.2;
  const first = 290 - ((lines.length - 1) * step) / 2;
  const text = lines
    .map((line, index) => `<text x="100" y="${first + index * step}" font-size="${size}" font-weight="700" fill="#16181d">${escape(line)}</text>`)
    .join("");
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" font-family="Segoe UI, Noto Sans, Arial, sans-serif">
    <defs><linearGradient id="brand"><stop stop-color="#7928ca"/><stop offset="1" stop-color="#ff0080"/></linearGradient></defs>
    <rect width="1200" height="630" fill="url(#brand)"/>
    <rect x="40" y="40" width="1120" height="550" rx="32" fill="#ffffff"/>
    ${text}
    <rect x="100" y="478" width="120" height="6" rx="3" fill="url(#brand)"/>
    <text x="100" y="535" font-size="32" fill="#354358">Ongun Demirağ · ongundemirag.com</text>
    <circle cx="950" cy="290" r="${PHOTO / 2 + 10}" fill="url(#brand)"/>
  </svg>`);
};

const main = async () => {
  const circle = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${PHOTO}" height="${PHOTO}"><circle cx="${PHOTO / 2}" cy="${PHOTO / 2}" r="${PHOTO / 2}"/></svg>`);
  const photo = await sharp(path.join(root, "images/Propic/ongun1.webp"))
    .resize(PHOTO, PHOTO, { fit: "cover" })
    .composite([{ input: circle, blend: "dest-in" }])
    .png()
    .toBuffer();

  for (const pathname of Object.keys(PAGES)) {
    const file = path.join(root, shareImageOf(pathname));
    fs.mkdirSync(path.dirname(file), { recursive: true });
    await sharp(pictureOf(shareTitleOf(pathname)))
      .composite([{ input: photo, left: 950 - PHOTO / 2, top: 290 - PHOTO / 2 }])
      .png({ palette: true, quality: 90 })
      .toFile(file);
    console.log(shareImageOf(pathname));
  }
};

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
