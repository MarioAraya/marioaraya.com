# 02 — Server Components vs Client Components

## El problema que resuelve

En React tradicional (pre-Next.js App Router), **todo el componente viaja al browser como JS**, se ejecuta en el browser, y fetchea datos desde el browser. Eso implica:
- Bundle JS grande
- Waterfall de requests (render → fetch → render)
- Datos expuestos al cliente (API keys, queries SQL)

App Router invierte el default: **los componentes se ejecutan en el servidor** y solo mandan HTML al cliente.

## La regla

| | Server Component | Client Component |
|---|---|---|
| Default? | ✅ sí | ❌ requiere `"use client"` |
| Ejecuta en | Servidor (build time o request time) | Browser |
| Puede hacer `async/await` | ✅ sí | ❌ no directo |
| Puede usar `useState` / `useEffect` | ❌ no | ✅ sí |
| Puede usar event handlers (`onClick`) | ❌ no | ✅ sí |
| Accede a APIs del browser (`localStorage`) | ❌ no | ✅ sí |
| JS enviado al cliente | 0 bytes | sí |

## Diagrama: quién hace qué

```mermaid
sequenceDiagram
    participant Browser
    participant Next as Next.js Server
    participant DB as Datos (archivo/API)

    Browser->>Next: GET /
    Next->>DB: lee projects.ts, skills.ts
    DB-->>Next: datos
    Note over Next: Renderiza Hero, Skills, ProjectCards<br/>como HTML puro — sin JS
    Next-->>Browser: HTML completo + CSS

    Note over Browser: Hidrata solo los Client Components<br/>(DarkToggle, DemoModal)
    Browser->>Browser: ejecuta JS de DarkToggle y DemoModal
```

## Ejemplo concreto — este proyecto

```tsx
// ✅ Server Component — lee datos en servidor, manda solo HTML
// No tiene "use client", no tiene useState
// src/components/SkillsSection.tsx
import { skills } from '@/data/skills'

export default function SkillsSection() {
  return (
    <section>
      {skills.map(tier => (
        <div key={tier.name}>
          <h3>{tier.name}</h3>
          <ul>{tier.techs.map(t => <li key={t}>{t}</li>)}</ul>
        </div>
      ))}
    </section>
  )
}
```

```tsx
// ✅ Client Component — necesita estado + evento del browser
// "use client" en la primera línea, siempre
// src/components/DarkToggle.tsx
"use client"

import { useTheme } from 'next-themes'

export default function DarkToggle() {
  const { theme, setTheme } = useTheme()
  return (
    <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  )
}
```

## Regla práctica: ¿Server o Client?

```
¿Necesita onClick, onChange, u otro event handler?  → Client
¿Necesita useState o useEffect?                      → Client
¿Necesita localStorage, window, document?            → Client
¿Necesita library que use hooks internamente?        → Client

¿Solo muestra datos? ¿Solo fetcha?                   → Server (default)
```

## Client Components dentro de Server Components

Un Server Component **puede** tener Client Components como hijos. La hidratación es selectiva.

```tsx
// Server Component (page.tsx)
import DarkToggle from './DarkToggle'    // Client Component
import Hero from './Hero'               // Server Component
import SkillsSection from './SkillsSection' // Server Component

export default function HomePage() {
  return (
    <>
      <DarkToggle />        {/* → se hidrata en browser */}
      <Hero />              {/* → HTML puro, 0 JS */}
      <SkillsSection />     {/* → HTML puro, 0 JS */}
    </>
  )
}
```

## Qué viene después

→ [`03-rendering-modes.md`](./03-rendering-modes.md) — Static vs Dynamic vs Streaming: cuándo se ejecuta cada Server Component.
