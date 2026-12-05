import type { ComponentPropsWithoutRef } from "react";
import { imagePresets, imageVariant } from "../../../lib/portfolioImages.mjs";

type Props = Omit<ComponentPropsWithoutRef<"img">, "alt" | "src" | "srcSet" | "sizes" | "width" | "height"> & {
  alt: string;
  src: string;
  preset: keyof typeof imagePresets;
  sizes: string;
};

export default function ResponsiveImage({ alt, src, preset, sizes, loading = "lazy", ...props }: Props) {
  const { widths, aspect } = imagePresets[preset];
  const width = widths[0];
  const srcSet = widths.map((size) => `${encodeURI(imageVariant(src, size))} ${size}w`).join(", ");

  // These variants are generated locally for the static GitHub Pages export.
  /* eslint-disable-next-line @next/next/no-img-element */
  return <img {...props} alt={alt} src={imageVariant(src, width)} srcSet={srcSet} sizes={sizes}
    width={width} height={Math.round(width / aspect)} loading={loading} decoding="async" />;
}
