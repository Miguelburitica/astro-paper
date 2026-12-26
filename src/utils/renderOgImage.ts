import { fontData, experimental_getFontFileURL } from "astro:assets";
import satori from "satori";
import sharp from "sharp";
import { getFontPathByWeight } from "@/utils/getFontPathByWeight";

type OgImage = {
  /** Large light text above the title, e.g. the time of writing */
  overline?: string;
  title: string;
  footer: string;
  background: string;
  ink: string;
};

async function loadFont(
  family: "--font-alegreya" | "--font-alegreya-sans",
  weight: number,
  requestUrl: URL
) {
  const path = getFontPathByWeight(fontData[family], weight);
  if (path === undefined) throw new Error("Cannot find the font path.");
  const response = await fetch(experimental_getFontFileURL(path, requestUrl));
  return response.arrayBuffer();
}

/** Social preview image: the sky of the post, its time and its title. */
export async function renderOgImage(
  { overline, title, footer, background, ink }: OgImage,
  requestUrl: URL
): Promise<Response> {
  const [serif, sansLight, sans] = await Promise.all([
    loadFont("--font-alegreya", 700, requestUrl),
    loadFont("--font-alegreya-sans", 300, requestUrl),
    loadFont("--font-alegreya-sans", 400, requestUrl),
  ]);

  const text = (children: string, style: Record<string, unknown>) => ({
    type: "div",
    props: { style, children },
  });

  const svg = await satori(
    {
      key: null,
      type: "div",
      props: {
        style: {
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          boxSizing: "border-box",
          padding: "56px 72px 150px",
          backgroundImage: background,
          color: ink,
        },
        children: [
          ...(overline
            ? [
                text(overline, {
                  fontFamily: "Alegreya Sans",
                  fontWeight: 300,
                  fontSize: 150,
                  lineHeight: 1,
                }),
              ]
            : []),
          text(title, {
            marginTop: 24,
            maxHeight: 240,
            overflow: "hidden",
            fontFamily: "Alegreya",
            fontWeight: 700,
            fontSize: title.length > 48 ? 60 : 84,
            lineHeight: 1.1,
          }),
          text(footer, {
            marginTop: 24,
            fontFamily: "Alegreya Sans",
            fontWeight: 400,
            fontSize: 34,
          }),
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      embedFont: true,
      fonts: [
        { name: "Alegreya", data: serif, weight: 700, style: "normal" },
        { name: "Alegreya Sans", data: sansLight, weight: 300 },
        { name: "Alegreya Sans", data: sans, weight: 400 },
      ],
    }
  );

  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
}
