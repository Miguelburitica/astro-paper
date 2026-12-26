import type { FontData } from "astro:assets";

export function getFontPathByWeight(
  fonts: FontData[],
  weight: number,
  options?: {
    style?: "normal" | "italic";
    format?: string;
  }
): string | undefined {
  const style = options?.style ?? "normal";
  const format = options?.format ?? "truetype";

  const matches = fonts.filter(
    font => font.weight === String(weight) && font.style === style
  );

  // Prefer the requested format across every match: woff2 entries are split by
  // subset, so the first one may not contain the basic Latin letters.
  for (const font of matches) {
    const src = font.src.find(file => file.format === format);
    if (src) return src.url;
  }

  return matches.find(font => font.src[0])?.src[0].url;
}
