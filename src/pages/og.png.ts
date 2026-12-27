import type { APIRoute } from "astro";
import { renderOgImage } from "@/utils/renderOgImage";
import config from "@/config";

export const GET: APIRoute = ({ url }) =>
  renderOgImage(
    {
      title: config.site.title,
      footer: config.site.description,
      background: "linear-gradient(#6a2d54, #b04a5e 78%, #f8c49c)",
      ink: "#ffffff",
    },
    url
  );
