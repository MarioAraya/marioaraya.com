# marioaraya.com — Spec

> Sitio personal de Mario Araya: portafolio + skills + blog + descarga de CV.
> Stack: **Next.js 15 App Router** (SSG/SSR) + Tailwind + TypeScript.
> Proyecto también funciona como **ejercicio de aprendizaje de Next.js** — ver `_learn/`.

---

## 1. Resumen y visión

Sitio personal minimalista que muestra quién es Mario (dev fullstack), vitrina de proyectos con demo en vivo embebida, niveles de skills por tecnología, blog técnico en Markdown, y descarga directa del CV. Objetivo: reclutador entiende en 30 segundos quién es Mario y puede descargar el CV sin fricción.

Prioridades de diseño (en orden):
1. **SEO** — HTML estático, Metadata API de Next, sitemap, OpenGraph.
2. **Footprint mínimo** — Server Components por default, Client Components solo donde hay interactividad.
3. **Poco código** — sin librerías de UI externas, sin backend propio.

---

## 2. Objetivos y no-objetivos (v1)

### Objetivos (v1)
- Home: nombre, tagline, stack principal, link a CV, links a GitHub/LinkedIn/email.
- Sección skills: tiers por tecnología (Experto / Intermedio / Básico).
- Sección proyectos: cards con nombre, descripción, stack, repo, botón "ver demo".
- Demo en vivo embebida vía `<iframe>` lazy (se carga solo al hacer clic).
- Blog: posts en MDX, listado + post individual con `generateStaticParams`.
- Descarga directa de CV (`/cv.pdf`).
- Dark mode desde el inicio (toggle manual, persiste en `localStorage`).
- Responsive mobile-first (375px hacia arriba).
- Deploy en VPS Contabo, Traefik + Let's Encrypt.

### No-objetivos (v1)
- Sin CMS, sin base de datos, sin auth.
- Sin backend propio (las apps demo tienen su propio backend).
- Sin analytics por ahora.
- Sin i18n — sitio en español, CV en inglés.

---

## 3. Skills (sección)

Mostrar tecnologías agrupadas por tier. Más honesto que número exacto.

| Tier | Tecnologías |
|---|---|
| Experto | React, TypeScript, Node.js, Next.js |
| Intermedio | Go, Docker, PostgreSQL, Git |
| Básico | Python, AWS, Kubernetes, Redis |

Renderizado: Server Component puro (datos en `src/data/skills.ts`, sin estado cliente).

---

## 4. Proyectos

| Proyecto | Repo | Demo URL | Stack |
|---|---|---|---|
| Cines (que ver hoy) | `que-ver-cine-hoy` | `cines.marioaraya.com` | FastAPI + scraper |
| Timer HIIT/Tabata | `timer-app` | `timer.marioaraya.com` | Preact + Vite, PWA |
| VGRadio | `vgradio-app` | `vgradio.marioaraya.com` | Go + web client |
| Cuerda (guitarra) | `cuerdas` | `cuerdas.marioaraya.com` | Svelte 5 + Vite, PWA |
| Ferias Libres CL | `ferias-libres-cl` | `ferias.marioaraya.com` | PWA mobile-first |

---

## 5. Stack

- **Next.js 15** — App Router, SSG por default, Server Components.
- **TypeScript** — estricto.
- **Tailwind CSS v4** — sin librerías de UI externas.
- **MDX** — posts del blog en `src/content/blog/`.
- **next-themes** — dark mode con `localStorage` y sin flash.
- **next/image** — imágenes optimizadas.
- **next/font** — fuentes sin layout shift.
- Deploy: estático exportado (`output: 'export'`) → nginx en Docker.

---

## 6. Estructura

```
src/
  app/
    layout.tsx             # root layout — fuentes, providers, dark mode
    page.tsx               # home — hero + skills + proyectos
    blog/
      page.tsx             # listado de posts
      [slug]/
        page.tsx           # post individual (generateStaticParams)
  components/
    Hero.tsx               # Server Component — nombre, tagline, CTAs
    SkillsSection.tsx      # Server Component — tiers de skills
    ProjectCard.tsx        # Server Component — card sin iframe
    DemoModal.tsx          # Client Component — iframe lazy ("use client")
    DarkToggle.tsx         # Client Component — toggle tema ("use client")
    ThemeProvider.tsx      # Client Component — wrapper next-themes
  data/
    projects.ts            # lista de proyectos
    skills.ts              # tiers de skills
  content/
    blog/                  # posts .mdx
public/
  cv.pdf
  og-image.png
  robots.txt
  favicon.ico
_learn/
  01-app-router.md         # diagrama + explicación App Router
  02-server-vs-client.md   # Server Components vs Client Components
  03-rendering-modes.md    # Static vs Dynamic vs Streaming
  04-metadata-api.md       # SEO con Next.js
  05-static-params.md      # generateStaticParams para blog
```

---

## 7. SEO

- `metadata` export en cada `page.tsx` (Metadata API de Next.js).
- `generateMetadata` para posts dinámicos del blog.
- `sitemap.xml` vía `app/sitemap.ts`.
- `robots.txt` vía `app/robots.ts`.
- HTML semántico, `alt` en imágenes.

---

## 8. Deploy

- `next.config.ts`: `output: 'export'` → build estático en `out/`.
- Dockerfile: build → nginx sirve `out/`.
- VPS Contabo + Traefik + Let's Encrypt.
- CI/CD: Gitea + Drone (mismo patrón que homelab).
- Ver `../2_docs/DEPLOY-CONTABO.md`.

---

## 9. Fases

1. **Fase 1 — Sitio estático**: home + skills + proyectos (links a repo) + CV. Deploy en Contabo.
2. **Fase 2 — Demos en vivo**: iframe lazy en DemoModal, deploy de las 5 apps en subdominios.
3. **Fase 3 — Blog**: MDX, `generateStaticParams`, RSS feed.
4. **Fase 4 (opcional)**: analytics self-hosted, OG image dinámica.
