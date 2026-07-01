# CLAUDE.md — marioaraya.com

Contexto permanente para Claude Code. La especificación vive en `SPEC.md`. Este archivo son las reglas de operación.

---

## Qué es

Sitio personal de Mario Araya. Portafolio + skills + blog + descarga de CV.
**También es proyecto de aprendizaje de Next.js** — cada feature introduce un concepto nuevo, documentado en `_learn/`.

## Stack

**Next.js 15** (App Router, SSG) + **TypeScript** + **Tailwind CSS v4** + **next-themes** + nginx en Docker.

- `output: 'export'` → build estático en `out/`
- Server Components por default — cero JS al cliente salvo que sea necesario
- Client Components (`"use client"`) solo para: DarkToggle, DemoModal, ThemeProvider
- Sin librerías de UI externas (no shadcn, no MUI, no Radix)

## Comandos

```bash
npm run dev        # dev server Next.js
npm run build      # build estático → out/
npm run start      # servir build (requiere output sin 'export')
```

## Reglas duras

1. **Server Component por default.** Si no necesita estado ni eventos del cliente, es Server Component.
2. **`"use client"` mínimo.** Solo donde haya `useState`, `useEffect`, event handlers, o APIs del browser.
3. **Iframe lazy.** El `<iframe src="...">` de demos NO carga al abrir la página. Se inyecta `src` solo al hacer clic. Evita penalizar LCP.
4. **Sin backend.** Sitio 100% estático. Sin API routes que no sean estáticas.
5. **SEO primero.** Todo `page.tsx` exporta `metadata`. Imágenes con `alt`. HTML semántico.
6. **Mobile-first.** Desde viewport 375px hacia arriba.
7. **Dark mode desde el inicio.** `next-themes` + Tailwind `darkMode: 'class'`. Sin flash al cargar.

## Estructura

```
src/
  app/
    layout.tsx             # root layout
    page.tsx               # home
    blog/page.tsx          # listado posts
    blog/[slug]/page.tsx   # post individual
  components/
    Hero.tsx               # Server Component
    SkillsSection.tsx      # Server Component
    ProjectCard.tsx        # Server Component
    DemoModal.tsx          # Client Component ("use client")
    DarkToggle.tsx         # Client Component ("use client")
    ThemeProvider.tsx      # Client Component ("use client")
  data/
    projects.ts            # fuente de verdad proyectos
    skills.ts              # fuente de verdad skills/tiers
  content/blog/            # posts .mdx
public/
  cv.pdf
_learn/                    # docs de aprendizaje Next.js (con diagramas)
```

## Skills configurados

Fuente de verdad: `src/data/skills.ts`. Tres tiers: Experto, Intermedio, Básico.

## Proyectos configurados

Fuente de verdad: `src/data/projects.ts`.

| Key | Demo URL |
|---|---|
| `cines` | `https://cines.marioaraya.com` |
| `timer` | `https://timer.marioaraya.com` |
| `vgradio` | `https://vgradio.marioaraya.com` |
| `cuerdas` | `https://cuerdas.marioaraya.com` |
| `ferias` | `https://ferias.marioaraya.com` |

## Deploy

- `next.config.ts`: `output: 'export'`
- Dockerfile: `npm run build` → nginx sirve `out/`
- VPS Contabo + Traefik + Let's Encrypt
- CI/CD: Gitea + Drone

## CV

Archivo fuente: `/Users/maaya/Projects/CV 2026/cvs getOnBoard/ENG FS React Next TS Node Go.docx`
Exportar a PDF → copiar a `public/cv.pdf` antes de cada deploy.

## Convenciones

- Español para copy del sitio.
- Inglés para código, comentarios de código y commits.
- Commits pequeños: un concepto / una sección por commit.
- Comentarios solo para explicar comportamiento de Next.js no obvio (para aprendizaje).
- Sin comentarios que expliquen qué hace el código (lo dicen los nombres).

## Aprendizaje

Cada commit que introduce un concepto nuevo de Next.js debe tener su `.md` correspondiente en `_learn/`.
Los `.md` usan diagramas Mermaid. Ver `_learn/01-app-router.md` como plantilla.
