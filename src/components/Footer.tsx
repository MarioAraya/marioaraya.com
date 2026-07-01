// Server Component: static footer, no client JS.
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted sm:flex-row">
        <p>© {year} Mario Araya</p>
        <ul className="flex items-center gap-5">
          <li>
            <a
              href="https://github.com/marioaraya"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              GitHub
            </a>
          </li>
          <li>
            <a
              href="https://linkedin.com/in/marioaraya"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href="mailto:arayaromero@gmail.com"
              className="transition-colors hover:text-foreground"
            >
              Email
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
