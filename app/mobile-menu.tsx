"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type Item = { href: string; label: string };

// Menu a tutto schermo sotto i 768px. Il pannello va in un portal su <body>:
// l'header ha backdrop-filter, che farebbe da contenitore a un figlio position:fixed.
export function MobileMenu({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    document.documentElement.classList.add("menu-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.documentElement.classList.remove("menu-open");
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        className="burger md:!hidden"
        aria-expanded={open}
        aria-controls="menu-mobile"
        aria-label={open ? "Chiudi il menu" : "Apri il menu"}
        onClick={() => setOpen((o) => !o)}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>

      {mounted &&
        createPortal(
          <div
            id="menu-mobile"
            className="mobile-menu md:!hidden"
            data-open={open || undefined}
            aria-hidden={!open}
            inert={!open}
          >
            <nav aria-label="Menu" className="flex flex-1 flex-col justify-center px-5">
              <ul>
                {items.map((it, i) => (
                  <li key={it.href} style={{ "--i": i } as React.CSSProperties}>
                    <Link href={it.href} onClick={close} className="mobile-menu-link">
                      <span className="mobile-menu-num" aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}.
                      </span>
                      <span className="display">{it.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mobile-menu-foot px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              <Link href="/richiedi-preventivo" onClick={close} className="btn btn-primary w-full">
                Richiedi preventivo <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
