# 05 — generateStaticParams: rutas dinámicas en build time

## El concepto

`[slug]` en el nombre de carpeta = ruta dinámica. Next.js necesita saber en build time qué slugs existen para generar el HTML de cada uno.

`generateStaticParams` = función que devuelve la lista de valores posibles. Next.js la llama durante `npm run build` y genera un HTML por cada combinación.

## Ejemplo mínimo

```tsx
// src/app/blog/[slug]/page.tsx

// 1. Decirle a Next qué slugs existen
export async function generateStaticParams() {
  // Puede leer archivos, llamar una API, lo que sea — corre en build time
  const posts = await getAllPosts()
  return posts.map(post => ({
    slug: post.slug, // nombre debe coincidir con el [slug] de la carpeta
  }))
}

// 2. Usar el parámetro en el componente
export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params // en Next 15, params es una Promise
  const post = await getPostBySlug(slug)
  return <article dangerouslySetInnerHTML={{ __html: post.html }} />
}
```

## Con múltiples parámetros

Si la ruta es `[category]/[slug]`:

```tsx
export async function generateStaticParams() {
  return [
    { category: 'nextjs', slug: 'intro' },
    { category: 'go', slug: 'goroutines' },
  ]
}
```

## Diagrama: flujo completo del blog

```mermaid
flowchart TD
    subgraph "npm run build"
        A["Lee src/content/blog/*.mdx"] --> B["generateStaticParams()"]
        B --> C["retorna: ['intro-nextjs', 'sobre-go']"]
        C --> D["Renderiza PostPage con slug='intro-nextjs'"]
        C --> E["Renderiza PostPage con slug='sobre-go'"]
        D --> F["generateMetadata para 'intro-nextjs'"]
        E --> G["generateMetadata para 'sobre-go'"]
        F --> H["out/blog/intro-nextjs/index.html"]
        G --> I["out/blog/sobre-go/index.html"]
    end

    subgraph "Runtime (nginx)"
        J["GET /blog/intro-nextjs"] --> H
        K["GET /blog/sobre-go"] --> I
    end
```

## Qué pasa si `output: 'export'` y alguien pide un slug que no existe

Con static export, nginx devuelve 404 (o el `not-found.html` si lo configuramos). No hay fallback dinámico. Para este proyecto está bien — los posts son fijos.

## Estructura de archivos del blog en este proyecto

```
src/
  app/
    blog/
      page.tsx              # lista todos los posts (Server Component)
      [slug]/
        page.tsx            # post individual (generateStaticParams aquí)
  content/
    blog/
      intro-nextjs.mdx      # slug = 'intro-nextjs'
      sobre-go.mdx          # slug = 'sobre-go'
  lib/
    blog.ts                 # funciones: getAllPosts(), getPostBySlug()
```

## Resumen visual

```
Archivo en disco                    URL generada
─────────────────────────────────────────────────
src/content/blog/intro-nextjs.mdx → /blog/intro-nextjs
src/content/blog/sobre-go.mdx     → /blog/sobre-go
```

La conexión la hace `generateStaticParams` leyendo los archivos en build time.

---

Con estos 5 documentos cubiertos los conceptos core de Next.js App Router que usa este proyecto:
1. Estructura de rutas por carpetas
2. Server vs Client Components
3. Static rendering (output: export)
4. Metadata API para SEO
5. generateStaticParams para blog
