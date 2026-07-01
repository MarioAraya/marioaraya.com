# CURRENT — marioaraya.com

Última sesión: 2026-07-01

## En progreso

### Fase 1 — sitio estático casi completo, falta CI + CV

Home terminal/hacker completa. Falta pipeline de deploy (Drone CI) y el CV PDF.

**Contexto recopilado:**
- Sitio Next.js 15 + Tailwind v4 + next-themes, `output: 'export'` → estático en `out/`
- Rediseño completo a estética terminal (inspirado en nulltrace-two.vercel.app)
- Repo Gitea propio: `http://192.168.0.103:3000/maaya/marioaraya.com` (rama `main`)
- 7 commits pusheados, árbol limpio

**Decisiones tomadas (recién implementadas):**
- Paleta terminal: bg `#0a0e14`, surface `#0f141d`/`#161d28`, fg `#e6edf3`, muted `#8b98a5`, **accent verde neón `#3ee87f`**, border `#1d2733`. Light mode = fallback invertido (accent `#0c8a4a`)
- Fuente: **JetBrains Mono** (headings/chips/prompts) + Geist Sans (párrafos)
- Dark = default (`defaultTheme="dark"`), light como toggle
- Section headings = comandos shell (`ls -la ~/skills`, `cat /var/log/projects`)
- Skills agrupados por proficiency como folders `ls -la` (`./expert`, `./daily-driver`, `./comfortable`, `./leveling-up`) — mapea "experiencia por tool"
- DemoModal: iframe lazy real (src NUNCA en DOM inicial, verificado 0 iframes), portal, focus trap, Escape, scroll lock
- CV: usuario lo exporta manual desde Word (no hay LibreOffice/pandoc local)

**Preguntas pendientes antes de continuar:**
1. Colores: aproximados de screenshots (browser MCP desconectado, no pude eyedrop). ¿Ajustar el verde con hex exactos?
2. `.drone.yml`: ¿deploy apunta a Contabo o primero probamos en homelab `.104`?

## Completado esta sesión

- [x] `create-next-app` — Next.js 15, TS, Tailwind v4, `output: 'export'` (commit 06e9d49)
- [x] Layout + Nav + Footer + dark mode (next-themes, tokens semánticos) (d1c65c3)
- [x] Rediseño terminal completo: Hero, SkillsSection (terminal window), ProjectCard, SectionHeading, data/skills.ts, data/projects.ts (322212a)
- [x] DemoModal — iframe lazy accesible vía portal (0283d72)
- [x] sitemap.ts + robots.ts (force-static) + og-image.png 1200×630 terminal (9b897e0)
- [x] Dockerfile multi-stage + nginx.conf + .dockerignore (942adbe)
- [x] Build limpio, lint limpio en cada commit

## Pendiente (próximos pasos inmediatos)

- [ ] `public/cv.pdf` — usuario exporta docx→PDF y lo deja ahí (link ya apunta a `/cv.pdf`)
- [ ] `.drone.yml` — pipeline build imagen + push registry + deploy Contabo
- [ ] Probar `docker build` local (requiere Docker Desktop encendido)
- [ ] Configurar DNS + Traefik en Contabo para `marioaraya.com` (ver `../2_docs/DEPLOY-CONTABO.md`)
- [ ] Fase 2: desplegar las 5 apps demo en subdominios; cada container debe permitir `frame-ancestors marioaraya.com` (CSP) para que el iframe del modal cargue
- [ ] Links reales GitHub/LinkedIn en Nav/Footer (ahora placeholders `github.com/marioaraya`)

## Notas

- **No pude testear docker build ni nginx** — Docker daemon apagado, nginx no instalado local. Config correcta por inspección; Drone CI valida al pushear
- **X-Frame-Options SAMEORIGIN** en nginx.conf protege ESTE sitio. Las demos embebidas necesitan su propio CSP `frame-ancestors` permitiendo marioaraya.com (Fase 2)
- Generar OG image: `rsvg-convert -w 1200 -h 630 scratchpad/og-image.svg -o public/og-image.png`
- create-next-app falla si hay archivos existentes → mover a /tmp, crear, restaurar
- metadata routes (sitemap/robots) con `output: 'export'` REQUIEREN `export const dynamic = "force-static"`
- Verificación lazy iframe: `curl -s localhost:3000 | grep -c '<iframe'` debe dar 0
