// Server Component: static terminal-style footer, no client JS.
export default function Footer() {
  const year = new Date().getFullYear();

  const social = [
    { href: "https://github.com/marioaraya", label: "github" },
    { href: "https://linkedin.com/in/marioaraya", label: "linkedin" },
    { href: "mailto:arayaromero@gmail.com", label: "email" },
  ];

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-4 px-6 py-8 font-mono text-sm text-muted sm:flex-row">
        <p>
          <span className="text-accent">$</span> echo &quot;© {year} Mario
          Araya&quot;
        </p>
        <ul className="flex items-center gap-5">
          {social.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  link.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="transition-colors hover:text-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
