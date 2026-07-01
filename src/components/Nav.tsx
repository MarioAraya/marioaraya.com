// Server Component: static nav shell. Only the theme toggle is a client island.
import Link from "next/link";
import DarkToggle from "./DarkToggle";

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-3xl items-center justify-between px-6">
        <Link
          href="/"
          className="font-mono text-sm font-semibold tracking-tight text-foreground transition-colors hover:text-accent"
        >
          mario<span className="text-accent">araya</span>
        </Link>

        <div className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 text-sm text-muted sm:flex">
            <li>
              <a href="#proyectos" className="transition-colors hover:text-foreground">
                Proyectos
              </a>
            </li>
            <li>
              <a href="#skills" className="transition-colors hover:text-foreground">
                Skills
              </a>
            </li>
            <li>
              <a href="/cv.pdf" className="transition-colors hover:text-foreground">
                CV
              </a>
            </li>
          </ul>
          <DarkToggle />
        </div>
      </nav>
    </header>
  );
}
