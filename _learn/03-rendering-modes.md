# 03 — Modos de rendering: Static vs Dynamic vs Streaming

## Los tres modos

Next.js App Router tiene tres momentos en que puede ejecutar un Server Component:

| Modo | Cuándo ejecuta | Resultado | Cuándo usarlo |
|---|---|---|---|
| **Static** (SSG) | `npm run build` — una vez | HTML en disco, servido por nginx | Datos que no cambian (portafolio, blog) |
| **Dynamic** (SSR) | Cada request | HTML generado en el momento | Datos que cambian por usuario/sesión |
| **Streaming** | Durante el request | HTML en chunks, con Suspense | Partes lentas sin bloquear el resto |

## Este proyecto usa Static

Un portafolio personal no necesita SSR — los datos (proyectos, skills, posts) no cambian en cada request.

`next.config.ts`:
```ts
const nextConfig = {
  output: 'export', // → build estático en out/, sin servidor Node en runtime
}
```

Con `output: 'export'`, Next.js genera archivos `.html` estáticos para cada ruta. Nginx los sirve directo sin Node.js.

## Diagrama: cuándo ejecuta cada modo

```mermaid
timeline
    title Ciclo de vida del rendering

    section Static (este proyecto)
        npm run build : Next ejecuta todos los Server Components
                      : Genera HTML para cada ruta
                      : Guarda en out/

    section Deploy
        nginx : Sirve archivos estáticos
              : Sin Node.js en runtime
              : Respuesta ~1ms

    section Dynamic (SSR — no este proyecto)
        Request del browser : Next ejecuta Server Components
                            : Fetchea datos frescos
                            : Genera HTML
                            : Responde al browser
```

## ¿Cómo sabe Next.js si usar Static o Dynamic?

Por default, **todo es static**. Se vuelve dynamic si:
- Lees `headers()` o `cookies()` en el componente
- Usas `searchParams` en la página
- Llamas a `fetch()` con `cache: 'no-store'`
- Usas `export const dynamic = 'force-dynamic'`

Para este portafolio, ninguno de esos aplica → todo static automáticamente.

## Blog: Static con rutas dinámicas (`generateStaticParams`)

El blog tiene rutas como `/blog/mi-post` — son "dinámicas" en nombre pero generadas estáticamente en build.

```tsx
// src/app/blog/[slug]/page.tsx

// Next.js llama esto en build time para saber qué slugs generar
export async function generateStaticParams() {
  const posts = await getAllPosts() // lee los archivos .mdx
  return posts.map(post => ({ slug: post.slug }))
}

// Se genera un HTML por cada slug devuelto arriba
export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug)
  return <article>{post.content}</article>
}
```

En build, Next llama `generateStaticParams` → obtiene `['intro-nextjs', 'sobre-go', ...]` → genera `out/blog/intro-nextjs/index.html`, etc.

## Diagrama: Static + generateStaticParams

```mermaid
flowchart TD
    A[npm run build] --> B[generateStaticParams]
    B --> C["slugs: ['post-1', 'post-2', 'post-3']"]
    C --> D[Renderiza PostPage con slug='post-1']
    C --> E[Renderiza PostPage con slug='post-2']
    C --> F[Renderiza PostPage con slug='post-3']
    D --> G["out/blog/post-1/index.html"]
    E --> H["out/blog/post-2/index.html"]
    F --> I["out/blog/post-3/index.html"]
```

## Resumen para este proyecto

```
Todas las rutas → Static (output: 'export')
/              → HTML generado en build
/blog          → HTML generado en build
/blog/[slug]   → HTML por slug, via generateStaticParams
```

Ventaja: nginx sirve HTML puro, sin Node.js, sin cold starts, con CDN si queremos.

## Qué viene después

→ [`04-metadata-api.md`](./04-metadata-api.md) — SEO con la Metadata API de Next.js (sin react-helmet, sin tags manuales).
