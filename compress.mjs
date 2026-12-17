import sharp from "sharp";
import fs from "fs";
import path from "path";

const root = "public/assets/images";
const walk = (d) =>
  fs
    .readdirSync(d, { withFileTypes: true })
    .flatMap((e) =>
      e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)],
    );

for (const f of walk(root)) {
  const ext = path.extname(f).toLowerCase();
  if (![".jpg", ".jpeg", ".png"].includes(ext)) continue;
  const before = fs.statSync(f).size;
  let img = sharp(f).rotate().resize({ width: 1920, withoutEnlargement: true });
  img =
    ext === ".png"
      ? img.png({ palette: true, quality: 80 })
      : img.jpeg({ quality: 80, mozjpeg: true });
  const buf = await img.toBuffer();
  if (buf.length < before) {
    fs.writeFileSync(f, buf);
    console.log(
      f,
      (before / 1e6).toFixed(1),
      "->",
      (buf.length / 1e6).toFixed(1),
      "MB",
    );
  }
}
