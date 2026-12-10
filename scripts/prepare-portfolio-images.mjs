import { mkdir, readdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import sharp from "sharp";
import { imagePresets, imageVariant } from "../lib/portfolioImages.mjs";

const publicDir = join(process.cwd(), "public");

async function writeImage(src, variant, resize) {
  const destination = join(publicDir, imageVariant(src, variant));
  await mkdir(dirname(destination), { recursive: true });
  const image = sharp(join(publicDir, src)).autoOrient();
  if (resize) image.resize(resize);
  await image.webp({ quality: 82 }).toFile(destination);
}

async function prepareSizes(src, { widths, aspect }) {
  for (const width of widths) {
    await writeImage(src, width, { width, height: Math.round(width / aspect), fit: "cover" });
  }
}

async function preparePortfolioImages() {
  await prepareSizes("/avatar.jpg", imagePresets.portrait);
  await writeImage("/avatar.jpg", "social");
  await writeImage("/hero/hero-poster.webp", "mobile", { width: 640, height: 720, fit: "cover" });

  const groups = [
    { dir: "projects", preset: imagePresets.project, extensions: /\.(?:webp|jpe?g|png)$/i },
    { dir: "recommendations", preset: imagePresets.recommendation, extensions: /\.webp$/i },
    { dir: "higlight", preset: imagePresets.thumbnail, extensions: /\.(?:webp|jpe?g|png)$/i },
  ];

  for (const { dir, preset, extensions } of groups) {
    for (const filename of await readdir(join(publicDir, dir))) {
      if (!extensions.test(filename)) continue;
      const src = `/${dir}/${filename}`;
      await prepareSizes(src, preset);
      if (dir === "higlight" && !filename.endsWith(".webp")) {
        await writeImage(src, "full");
      }
    }
  }
}

await preparePortfolioImages();
