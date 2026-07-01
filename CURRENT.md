# CURRENT — marioaraya.com

Última sesión: 2026-07-01

## En progreso

### Implementación del sitio — Fase 1

Proyecto inicializado y configurado. Próximo paso: construir la estructura real (data, layout, componentes).

**Contexto recopilado:**
- Next.js 15 App Router + TypeScript + Tailwind v4 + next-themes instalados
- `output: 'export'` configurado → build estático en `out/`, sin Node en runtime
- Repo propio en Gitea: `http://192.168.0.103:3000/maaya/marioaraya.com` (rama `main`)
- Build pasa limpio (`npm run build` → `○ /` static)

**Decisiones tomadas:**
- Next.js en lugar de Astro — mejor para aprender App Router/SSR
- Skills por tiers (Experto/Intermedio/Básico) en lugar de rating numérico
- Blog en Fase 3, no en v1
- Dark mode desde el inicio con `next-themes` + Tailwind `darkMode: 'class'`
- Sin librerías de UI externas (no shadcn, no MUI)
- `marioaraya.com` es repo independiente (no parte del monorepo `dev/`)

**Preguntas pendientes antes de continuar:**
1. ¿Hay diseño visual de referencia? (Figma, screenshot, sitio similar)
2. ¿Tipografía preferida? (Inter es el default de Next.js)

## Completado esta sesión

- [x] SPEC.md — spec completa con Next.js, skills tiers, blog, dark mode, fases
- [x] CLAUDE.md — reglas de operación (Server/Client Components, iframe lazy, etc.)
- [x] `_learn/` — 5 docs con diagramas Mermaid: App Router, Server vs Client, rendering modes, Metadata API, generateStaticParams
- [x] Repo Gitea creado: `http://192.168.0.103:3000/maaya/marioaraya.com`
- [x] `npx create-next-app@latest` — Next.js 15, TypeScript, Tailwind v4, App Router
- [x] `next-themes` instalado
- [x] `next.config.ts` con `output: 'export'`
- [x] Build limpio verificado
- [x] 2 commits pusheados a Gitea (`main`)

## Pendiente (próximos pasos inmediatos)

- [ ] Limpiar archivos default de Next.js (SVGs en `public/`, contenido boilerplate de `page.tsx`, `globals.css`)
- [ ] Crear `src/data/projects.ts` — 5 proyectos (cines, timer, vgradio, cuerdas, ferias)
- [ ] Crear `src/data/skills.ts` — tiers Experto/Intermedio/Básico
- [ ] `src/components/ThemeProvider.tsx` — Client Component, wrappea next-themes
- [ ] `src/components/DarkToggle.tsx` — Client Component, toggle dark/light
- [ ] `src/app/layout.tsx` — root layout con fuentes (next/font), ThemeProvider, nav, footer
- [ ] `src/components/Hero.tsx` — Server Component, nombre + tagline + CTAs
- [ ] `src/components/SkillsSection.tsx` — Server Component, tiers de skills
- [ ] `src/components/ProjectCard.tsx` — Server Component, card sin iframe
- [ ] `src/components/DemoModal.tsx` — Client Component, iframe lazy al clic
- [ ] Conectar todo en `src/app/page.tsx`

## Notas

- `create-next-app` falló primera vez por archivos existentes → solución: mover a /tmp, crear app, restaurar
- `AGENTS.md` generado por create-next-app — puede borrarse
- Tailwind v4 no usa `tailwind.config.ts` — dark mode se configura en `globals.css` con `@variant dark`
- Referencia diseño: brittanychiang.com, onepagelove.com, bestfolios.com
- `_learn/` usa Mermaid — renderiza en Gitea y VS Code
