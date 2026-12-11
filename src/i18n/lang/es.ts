import type { UIStrings } from "../types";

export default {
  nav: {
    home: "Inicio",
    posts: "Posts",
    tags: "Etiquetas",
    about: "Sobre mí",
    archives: "Archivo",
    search: "Buscar",
  },
  post: {
    publishedAt: "Publicado el",
    updatedAt: "Actualizado",
    sharePostIntro: "Comparte este post:",
    sharePostOn: "Comparte este post en {{platform}}",
    sharePostViaEmail: "Comparte este post por correo",
    tagLabel: "Etiquetas",
    backToTop: "Volver arriba",
    tableOfContents: "Contenido",
    goBack: "Volver",
    editPage: "Editar página",
    previousPost: "Post anterior",
    nextPost: "Post siguiente",
  },
  pagination: {
    prev: "Anterior",
    next: "Siguiente",
    page: "Página",
  },
  home: {
    socialLinks: "Redes",
    featured: "Destacados",
    recentPosts: "Posts recientes",
    allPosts: "Todos los posts",
  },
  footer: {
    copyright: "Copyright",
    allRightsReserved: "Todos los derechos reservados.",
  },
  pages: {
    tagTitle: "Etiqueta",
    tagDesc: "Todos los posts con la etiqueta",

    tagsTitle: "Etiquetas",
    tagsDesc: "Todas las etiquetas usadas en los posts.",

    postsTitle: "Posts",
    postsDesc: "Todo lo que he publicado.",

    archivesTitle: "Archivo",
    archivesDesc: "Todos los posts, por fecha.",

    searchTitle: "Buscar",
    searchDesc: "Busca cualquier post...",
  },
  a11y: {
    skipToContent: "Saltar al contenido",
    skipTableOfContents: "Saltar el índice",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    toggleTheme: "Cambiar tema",
    searchPlaceholder: "Buscar posts...",
    noResults: "No hay resultados",
    goToPreviousPage: "Ir a la página anterior",
    goToNextPage: "Ir a la página siguiente",
  },
  notFound: {
    title: "404 No encontrado",
    message: "Esta página no existe",
    goHome: "Volver al inicio",
  },
} satisfies UIStrings;
