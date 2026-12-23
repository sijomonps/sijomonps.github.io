import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { join, parse } from "node:path";
import sharp from "sharp";

const manifest = {};
const output = "public/optimized/images";
await mkdir(output, { recursive: true });
const existing = new Set(await readdir(output));

// Version by source and recipe so an edit invalidates just that image's cache.
async function prepare(src, widths, { crop = false, scenery = false, quality = 78 } = {}) {
  const input = await readFile(join("public", src));
  const { width, height } = (await sharp(input).metadata()).autoOrient;
  const limit = crop ? Math.min(width, Math.floor(height * 1.6)) : width;
  const sizes = [...new Set(widths.map(w => Math.min(w, limit)))];
  const hash = createHash("sha256").update(input)
    .update(JSON.stringify([1, sharp.versions.sharp, quality, crop])).digest("hex").slice(0, 16);
  const slug = parse(src).name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
  const base = `${slug}-${hash}`;
  manifest[src] = { base, widths: sizes, width: crop ? 16 : width, height: crop ? 10 : height };

  for (const size of sizes) {
    for (const format of scenery ? ["webp", "avif"] : ["webp"]) {
      const file = `${base}-${size}.${format}`;
      if (existing.has(file)) continue;
      const image = sharp(input).autoOrient().resize({
        width: size, height: crop ? Math.round(size / 1.6) : undefined, withoutEnlargement: true,
      });
      const encoded = format === "avif"
        ? await image.avif({ quality: 57, effort: 5 }).toBuffer()
        : await image.webp({ quality, effort: 5 }).toBuffer();
      // Keep a smaller existing WebP at native size rather than recompressing it.
      const original = format === "webp" && src.endsWith(".webp") && !crop && size === width;
      await writeFile(join(output, file), original && input.length <= encoded.length ? input : encoded);
    }
  }
}

await prepare("/avatar.jpg", [256, 448, 640, 800], { quality: 84 });
await prepare("/hero/backwaters.webp", [768, 1152, 1440, 1672], { scenery: true, quality: 84 });
await prepare("/hero/backwaters-portrait.webp", [480, 720, 863], { scenery: true, quality: 84 });
await prepare("/hero/daybreak.webp", [768, 1152, 1440, 1672], { scenery: true, quality: 84 });
await prepare("/hero/daybreak-portrait.webp", [480, 720, 863], { scenery: true, quality: 84 });
await prepare("/hero/beanbag-avatar.webp", [96, 160, 240, 320, 440], { quality: 85 });
await prepare("/hero/avatar-rise.webp", [288], { quality: 86 });
await prepare("/hero/avatar-walk.webp", [576], { quality: 86 });
await prepare("/hero/section-guide.webp", [320, 640], { quality: 83 });
await prepare("/hero/avatar-actions.webp", [256, 384, 512, 768], { quality: 82 });
for (const sheet of ["flight", "quotes"]) {
  await prepare(`/hero/avatar-${sheet}.webp`, [384, 768], { quality: 82 });
}
for (const dir of ["projects", "recommendations", "higlight"]) {
  for (const name of (await readdir(`public/${dir}`)).sort()) {
    if (!/\.(webp|png|jpe?g)$/i.test(name)) continue;
    const src = `/${dir}/${name}`;
    if (dir === "projects") {
      await prepare(src, [256, 352, 480, 640, 896, 1200], { crop: name !== "marianresearch.webp", quality: 83 });
    } else if (dir === "recommendations") {
      await prepare(src, [64, 96, 144, 216], { quality: 82 });
    } else {
      await prepare(src, [96, 160, 240, 360, 540, 800, 1200]);
    }
  }
}
await writeFile("lib/images.generated.json", JSON.stringify(manifest));
