# Un pensadero

Mi blog personal: tecnología, malparidéz y no mucho más.

**[astro-paper-three-lovat.vercel.app](https://astro-paper-three-lovat.vercel.app/)**

## El diseño

Cada post lleva el cielo de la hora en que se escribió. La hora sale de `pubDatetime`, en la zona horaria del sitio, y con ella se calculan los colores de la tarjeta, del encabezado del post y de la imagen que aparece al compartirlo. En la portada, la franja es un día completo y cada punto es un post.

| Qué cambiar                          | Dónde                                                                      |
| :----------------------------------- | :------------------------------------------------------------------------- |
| Título, URL, redes y opciones        | `astro-paper.config.ts`                                                    |
| Colores del cielo por hora           | `src/utils/sky.ts`                                                         |
| Franja del día en la portada         | `src/components/DayStrip.astro`                                            |
| Colores de la página, claro y oscuro | `src/styles/theme.css`                                                     |
| Transiciones entre páginas           | clases `vt-*` en `src/styles/global.css` y `src/utils/toTransitionName.ts` |
| Siempre oscuro o con botón de tema   | `lightAndDarkMode` en `astro-paper.config.ts`                              |

## Escribir un post

Crea un archivo `.md` en `src/content/posts/`:

```md
---
title: "Título"
pubDatetime: 2026-12-26T21:30:00-05:00
featured: false
tags:
  - personal
description: "Una línea que resuma el post"
---

Aquí va el texto.
```

Con `draft: true` el post no se publica.

## Comandos

| Comando        | Qué hace                                   |
| :------------- | :----------------------------------------- |
| `pnpm install` | Instala las dependencias                   |
| `pnpm dev`     | Abre el sitio en `localhost:4321`          |
| `pnpm build`   | Revisa tipos, compila y genera el buscador |
| `pnpm preview` | Muestra el resultado de `pnpm build`       |

Cada push a `main` se publica solo en Vercel.

## Créditos

Construido con [Astro](https://astro.build/) sobre el tema [AstroPaper](https://github.com/satnaing/astro-paper) de [Sat Naing](https://satnaing.dev), con licencia MIT.
