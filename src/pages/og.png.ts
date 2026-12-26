import type { APIRoute } from "astro";
import { renderOgImage } from "@/utils/renderOgImage";
import config from "@/config";

export const GET: APIRoute = ({ url }) =>
  renderOgImage(
    {
      title: config.site.title,
      footer: config.site.description,
      background: "linear-gradient(#3b3670, #a9566a 78%, #f0bd8f)",
      ink: "#ffffff",
    },
    url
  );
