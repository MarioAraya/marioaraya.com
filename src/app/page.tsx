// Home. Sections (skills, projects) land in later commits — this establishes
// the hero and the page shell so the layout and theme are verifiable now.
export default function Home() {
  return (
    <div className="mx-auto max-w-3xl px-6">
      <section className="flex min-h-[70vh] flex-col justify-center py-20">
        <p className="font-mono text-sm text-accent">Fullstack Developer</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Mario Araya
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          Construyo aplicaciones web de punta a punta con React, Next.js, Go y
          TypeScript. Acá viven mis proyectos, cada uno con demo en vivo.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href="#proyectos"
            className="inline-flex h-11 items-center justify-center rounded-md bg-accent px-6 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Ver proyectos
          </a>
          <a
            href="/cv.pdf"
            className="inline-flex h-11 items-center justify-center rounded-md border border-border px-6 text-sm font-medium text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Descargar CV
          </a>
        </div>
      </section>
    </div>
  );
}
