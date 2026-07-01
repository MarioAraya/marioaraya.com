"use client";

// Client Component: opens a live demo in a terminal-styled modal.
// The iframe is lazy — its src is never in the DOM until the user clicks,
// so no demo app loads on page view (LCP + not fetching unrequested apps).
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

export default function DemoModal({
  demoUrl,
  title,
}: {
  demoUrl: string;
  title: string;
}) {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;

    // Move focus into the dialog and restore it to the trigger on close.
    const trigger = triggerRef.current;
    const dialog = dialogRef.current;
    const focusables = dialog?.querySelectorAll<HTMLElement>(
      'button, a[href], iframe, [tabindex]:not([tabindex="-1"])',
    );
    focusables?.[0]?.focus();

    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      // Minimal focus trap: keep Tab cycling inside the dialog.
      if (e.key === "Tab" && focusables && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      trigger?.focus();
    };
  }, [open, close]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          setLoaded(false);
          setOpen(true);
        }}
        className="font-mono text-sm text-accent transition-opacity hover:opacity-80"
      >
        ./ver-demo →
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
          >
            {/* Backdrop */}
            <button
              type="button"
              aria-label="Cerrar demo"
              onClick={close}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              tabIndex={-1}
            />

            {/* Terminal window */}
            <div
              ref={dialogRef}
              className="relative flex h-[85vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-border bg-surface shadow-2xl"
            >
              {/* Title bar */}
              <div className="flex items-center gap-2 border-b border-border bg-surface-raised px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-accent" aria-hidden />
                <span
                  className="h-3 w-3 rounded-full bg-muted/50"
                  aria-hidden
                />
                <span
                  className="h-3 w-3 rounded-full bg-muted/50"
                  aria-hidden
                />
                <span
                  id={titleId}
                  className="ml-3 truncate font-mono text-xs text-muted"
                >
                  {demoUrl.replace(/^https?:\/\//, "")}
                </span>
                <div className="ml-auto flex items-center gap-4 font-mono text-xs">
                  <a
                    href={demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted transition-colors hover:text-accent"
                  >
                    abrir ↗
                  </a>
                  <button
                    type="button"
                    onClick={close}
                    aria-label="Cerrar demo"
                    className="text-muted transition-colors hover:text-accent"
                  >
                    [x]
                  </button>
                </div>
              </div>

              {/* Lazy iframe — only mounted while open, so it loads on demand */}
              <div className="relative flex-1 bg-background">
                {!loaded && (
                  <div
                    className="absolute inset-0 flex items-center justify-center font-mono text-sm text-muted"
                    role="status"
                  >
                    <span className="text-accent">$</span>
                    <span className="ml-2">cargando {title}</span>
                    <span className="cursor-blink ml-1 text-accent">_</span>
                  </div>
                )}
                <iframe
                  src={demoUrl}
                  title={`Demo en vivo: ${title}`}
                  onLoad={() => setLoaded(true)}
                  className="h-full w-full border-0"
                  loading="lazy"
                />
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
