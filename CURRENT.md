# CURRENT — marioaraya.com

Última sesión: 2026-07-01

## En progreso

### Inicialización del proyecto Next.js

Spec y docs de aprendizaje listos. Proyecto aún sin código Next.js — próximo paso es crear el proyecto con `create-next-app`.

**Contexto recopilado:**
- Stack: Next.js 15 App Router + TypeScript + Tailwind v4 + next-themes
- `output: 'export'` → build estático, nginx en Docker, sin Node en runtime
- Blog con MDX + `generateStaticParams` (Fase 3, no en v1)
- Skills: tiers Experto/Intermedio/Básico (no números, más creíble para reclutadores)
- Dark mode desde el inicio con `next-themes`

**Decisiones tomadas:**
- Next.js en lugar de Astro — mejor para aprender SSR/App Router
- Cada feature introduce un concepto, documentado en `_learn/` con diagramas Mermaid
- Tiers de skills en lugar de rating numérico (4/10 se ve arbitrario)
- Blog en Fase 3, no en v1

**Preguntas pendientes antes de continuar:**
1. ¿Hay diseño visual de referencia? (Figma, screenshot, sitio similar como brittanychiang.com)
2. ¿Cuál es la fuente/tipografía preferida? (Inter es el default de Next.js)

## Completado esta sesión

- [x] SPEC.md actualizado para Next.js (skills, blog, dark mode, estructura)
- [x] CLAUDE.md actualizado con reglas Next.js
- [x] `_learn/01-app-router.md` — estructura de rutas + diagrama
- [x] `_learn/02-server-vs-client.md` — Server vs Client Components + diagramas
- [x] `_learn/03-rendering-modes.md` — Static vs Dynamic + generateStaticParams
- [x] `_learn/04-metadata-api.md` — SEO con Metadata API
- [x] `_learn/05-static-params.md` — blog con generateStaticParams

## Pendiente (próximos pasos inmediatos)

- [ ] `npx create-next-app@latest . --typescript --tailwind --app --src-dir --import-alias "@/*"`
- [ ] Instalar dependencias: `next-themes`
- [ ] Configurar `next.config.ts` con `output: 'export'`
- [ ] Configurar `tailwind.config.ts` con `darkMode: 'class'`
- [ ] Crear `src/data/skills.ts` + `src/data/projects.ts`
- [ ] Implementar `ThemeProvider.tsx` (Client Component, wrappea next-themes)
- [ ] Implementar `BaseLayout` en `src/app/layout.tsx` con fuentes + ThemeProvider
- [ ] Implementar `Hero.tsx` (Server Component)
- [ ] Implementar `SkillsSection.tsx` (Server Component)
- [ ] Implementar `ProjectCard.tsx` (Server Component)
- [ ] Implementar `DemoModal.tsx` (Client Component, iframe lazy)
- [ ] Implementar `DarkToggle.tsx` (Client Component)
- [ ] Conectar todo en `src/app/page.tsx`

## Notas

- Docs de aprendizaje en `_learn/` usan Mermaid — renderiza en GitHub y VS Code (extensión)
- Referencia de diseño sugerida: brittanychiang.com (el concepto, no copiar)
- Stack de inspiración para portfolios dev: onepagelove.com, bestfolios.com
