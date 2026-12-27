import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://astro-paper-three-lovat.vercel.app/",
    title: "Un pensadero",
    description: "Tecnología, malparidéz y no mucho más",
    author: "Miguel Buriticá",
    profile: "https://www.linkedin.com/in/miguel-antonio-buritica-vargas/",
    ogImage: "default-og.jpg",
    lang: "es",
    timezone: "America/Bogota",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: false, // siempre oscuro; con true vuelven el botón y el modo claro
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: true,
      url: "https://github.com/Miguelburitica/astro-paper/edit/main/",
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "github",   url: "https://github.com/Miguelburitica" },
    { name: "linkedin", url: "https://www.linkedin.com/in/miguel-antonio-buritica-vargas/" },
  ],
  shareLinks: [
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "x",        url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "pinterest", url: "https://pinterest.com/pin/create/button/?url=" },
    { name: "mail",     url: "mailto:?subject=See%20this%20post&body=" },
  ],
});