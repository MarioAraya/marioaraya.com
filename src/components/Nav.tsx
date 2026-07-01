// Server Component: terminal-prompt nav. Only DarkToggle is a client island.
import Link from "next/link";
import DarkToggle from "./DarkToggle";

const links = [
  { href: "#skills", label: "skills" },
  { href: "#proyectos", label: "proyectos" },
  { href: "/cv.pdf", label: "cv" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-3xl items-center justify-between px-6">
        <Link
          href="/"
          className="font-mono text-lg font-bold tracking-tight text-accent transition-opacity hover:opacity-80"
        >
          ./marioaraya
        </Link>

        <div className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 font-mono text-sm text-muted sm:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="transition-colors hover:text-accent"
                >
                  <span className="text-accent">~/</span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <DarkToggle />
        </div>
      </nav>
    </header>
  );
}
