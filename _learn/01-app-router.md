# 01 — App Router: estructura de archivos = rutas

## Concepto

En Next.js App Router, **la estructura de carpetas dentro de `src/app/` ES el sistema de rutas**.
No hay que configurar nada. La URL viene del path del archivo.

| Archivo | URL |
|---|---|
| `src/app/page.tsx` | `/` |
| `src/app/blog/page.tsx` | `/blog` |
| `src/app/blog/[slug]/page.tsx` | `/blog/mi-post` |
| `src/app/layout.tsx` | envuelve TODAS las rutas |

## Archivos especiales

| Nombre | Para qué |
|---|---|
| `page.tsx` | contenido visible de esa ruta |
| `layout.tsx` | shell que persiste entre rutas hijas |
| `loading.tsx` | UI de loading mientras carga el Server Component |
| `error.tsx` | UI de error si el componente falla |
| `not-found.tsx` | UI para 404 |
| `route.ts` | API endpoint (no lo usamos en este proyecto) |

## Diagrama

```mermaid
graph TD
    A["src/app/layout.tsx<br/>(root layout — siempre presente)"]
    B["src/app/page.tsx<br/>URL: /"]
    C["src/app/blog/layout.tsx<br/>(opcional — solo para /blog/*)"]
    D["src/app/blog/page.tsx<br/>URL: /blog"]
    E["src/app/blog/[slug]/page.tsx<br/>URL: /blog/mi-post"]

    A --> B
    A --> C
    C --> D
    C --> E
```

## Cómo funciona `layout.tsx`

`layout.tsx` recibe `children` y los envuelve. El root layout es obligatorio y debe tener `<html>` y `<body>`.

```tsx
// src/app/layout.tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
```

El layout NO se vuelve a renderizar al navegar entre rutas hijas — persiste. Por eso va ahí el nav, el footer, los providers.

## Segmentos dinámicos

`[slug]` en el nombre de carpeta = parámetro dinámico. En el componente se recibe como prop:

```tsx
// src/app/blog/[slug]/page.tsx
export default function PostPage({ params }: { params: { slug: string } }) {
  // params.slug = "mi-post" para URL /blog/mi-post
}
```

## Para este proyecto

```
src/app/
  layout.tsx        ← root layout: ThemeProvider, fuentes, nav, footer
  page.tsx          ← home: Hero + Skills + Proyectos
  blog/
    page.tsx        ← listado de posts
    [slug]/
      page.tsx      ← post individual
```

## Qué viene después

→ [`02-server-vs-client.md`](./02-server-vs-client.md) — por qué los componentes NO envían JS al cliente por default.
