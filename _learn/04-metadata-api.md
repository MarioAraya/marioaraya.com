# 04 — Metadata API: SEO sin librerías

## El problema que resuelve

En React puro se necesitaba `react-helmet` o manipular `document.head` desde el cliente para poner `<title>` y `<meta>`. Problema: los crawlers de Google veían el HTML antes de que React ejecutara y no encontraban los meta tags.

Con App Router, los meta tags se generan en el servidor → están en el HTML que llega al crawler.

## Dos formas de exportar metadata

### 1. Metadata estática (para páginas fijas)

```tsx
// src/app/page.tsx
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mario Araya — Fullstack Dev',
  description: 'Portafolio de Mario Araya. React, Next.js, Go, TypeScript.',
  openGraph: {
    title: 'Mario Araya — Fullstack Dev',
    description: 'Portafolio de Mario Araya.',
    url: 'https://marioaraya.com',
    siteName: 'Mario Araya',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    locale: 'es_CL',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mario Araya — Fullstack Dev',
    images: ['/og-image.png'],
  },
}
```

### 2. Metadata dinámica (para posts del blog)

```tsx
// src/app/blog/[slug]/page.tsx
import type { Metadata } from 'next'
import { getPostBySlug } from '@/lib/blog'

// Next.js llama esto en build time para generar los <meta> de cada post
export async function generateMetadata(
  { params }: { params: { slug: string } }
): Promise<Metadata> {
  const post = await getPostBySlug(params.slug)
  return {
    title: `${post.title} — Mario Araya`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
    },
  }
}
```

## Cómo funciona el title con template

Si defines `title.template` en el root layout, todas las páginas hijas lo heredan automáticamente:

```tsx
// src/app/layout.tsx
export const metadata: Metadata = {
  title: {
    template: '%s — Mario Araya', // %s = título de la página hija
    default: 'Mario Araya — Fullstack Dev',
  },
  description: 'Portafolio de Mario Araya.',
}
```

```tsx
// src/app/blog/page.tsx
export const metadata: Metadata = {
  title: 'Blog', // → genera: "Blog — Mario Araya"
}
```

## Diagrama: cómo fluye metadata en build

```mermaid
flowchart TD
    A[npm run build] --> B["layout.tsx exporta metadata\n(template + description base)"]
    A --> C["page.tsx exporta metadata\n(title: 'Blog')"]
    A --> D["[slug]/page.tsx llama generateMetadata\n(para cada post)"]

    B --> E["<title>Mario Araya — Fullstack Dev</title>"]
    C --> F["<title>Blog — Mario Araya</title>"]
    D --> G["<title>Intro a Next.js — Mario Araya</title>"]

    E --> H[HTML final en out/index.html]
    F --> I[HTML final en out/blog/index.html]
    G --> J[HTML final en out/blog/intro-nextjs/index.html]
```

## Archivos especiales para SEO

Next.js genera `sitemap.xml` y `robots.txt` si existen estos archivos:

```tsx
// src/app/sitemap.ts
import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://marioaraya.com', lastModified: new Date() },
    { url: 'https://marioaraya.com/blog', lastModified: new Date() },
  ]
}
```

```tsx
// src/app/robots.ts
import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://marioaraya.com/sitemap.xml',
  }
}
```

## Qué viene después

→ [`05-static-params.md`](./05-static-params.md) — `generateStaticParams` en detalle: cómo el blog genera una página HTML por post en build time.
