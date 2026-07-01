// Server Component: terminal-prompt hero. No client state needed.

export default function Hero() {
  return (
    <section className="flex min-h-[70vh] flex-col justify-center py-20">
      <p className="font-mono text-sm text-accent">
        <span className="text-muted">op@node</span>
        <span className="text-muted"> : ~ $ </span>
        whoami
      </p>

      <h1 className="mt-6 font-mono text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
        Mario Araya
        <span className="cursor-blink ml-1 text-accent">_</span>
      </h1>

      <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
        Desarrollador fullstack. Construyo aplicaciones web de punta a punta con{" "}
        <span className="text-foreground">React</span>,{" "}
        <span className="text-foreground">Next.js</span>,{" "}
        <span className="text-foreground">Go</span> y{" "}
        <span className="text-foreground">TypeScript</span>. Acá viven mis
        proyectos, cada uno con demo en vivo.
      </p>

      <div className="mt-10 flex flex-col gap-3 font-mono text-sm sm:flex-row">
        <a
          href="#proyectos"
          className="inline-flex h-11 items-center justify-center rounded-md bg-accent px-6 font-medium text-accent-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          ./ver-proyectos
        </a>
        <a
          href="/cv.pdf"
          className="inline-flex h-11 items-center justify-center rounded-md border border-border px-6 font-medium text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          cat cv.pdf
        </a>
      </div>
    </section>
  );
}
