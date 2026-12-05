export const imagePresets = {
  portrait: { widths: [120, 240], aspect: 1 },
  recommendation: { widths: [56, 112], aspect: 1 },
  project: { widths: [320, 448, 640, 896], aspect: 16 / 10 },
  thumbnail: { widths: [96, 192], aspect: 1 },
};

export function imageVariant(src, variant) {
  return `/optimized${src}.${variant}.webp`;
}
