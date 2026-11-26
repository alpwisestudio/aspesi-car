import Image from "next/image";
import Link from "next/link";
import { business } from "./content";
import { Motion } from "./motion";
import { MobileMenu } from "./mobile-menu";
import logo from "@/assets/photos/logo-dark.png";

export const wrap = "mx-auto w-full max-w-[1200px] px-5 sm:px-8";

const navItems = [
  { href: "/#revisione", label: "Revisione" },
  { href: "/#officina", label: "Officina" },
  { href: "/#storia", label: "Chi siamo" },
  { href: "/#orari", label: "Orari e sede" },
];

export function PhoneIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px]" fill="currentColor">
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
    </svg>
  );
}

export function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px]" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.6-.3z" />
    </svg>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow mb-5 flex items-center gap-3 text-sm font-medium tracking-wide text-brand-bright">
      <span className="h-px w-8 bg-brand-bright" aria-hidden="true" />
      {children}
    </p>
  );
}

export function SiteHeader() {
  return (
    <>
      <Motion />
      <a
        href="#contenuto"
        className="sr-only bg-brand px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50"
      >
        Vai al contenuto
      </a>
      <header className="site-header fixed inset-x-0 top-0 z-40 border-b border-line bg-ground/75 backdrop-blur-md">
        <div className="scroll-progress" aria-hidden="true" />
        <div className={`${wrap} nav-row flex h-16 items-center justify-between gap-6`}>
          <Link href="/" className="shrink-0" aria-label="Aspesi Car Service, home">
            <Image src={logo} alt="Aspesi Car Service" className="h-9 w-auto" preload />
          </Link>
          <nav aria-label="Principale" className="hidden md:block">
            <ul className="flex gap-8 text-sm text-muted">
              {navItems.map((it) => (
                <li key={it.href}>
                  <Link className="link-draw py-2 hover:text-ink" href={it.href}>{it.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link href="/richiedi-preventivo" className="btn btn-primary !min-h-10 !px-4 text-sm max-md:!hidden">
            Richiedi preventivo
            <span className="arrow" aria-hidden="true">→</span>
          </Link>
          <MobileMenu items={navItems} />
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line py-12 text-sm text-muted">
      <div className={`${wrap} grid gap-8 sm:grid-cols-[auto_1fr_auto] sm:items-start`}>
        <Image src={logo} alt="Aspesi Car Service" className="h-10 w-auto" />
        <div className="space-y-1 sm:pl-6">
          <p className="text-ink">{business.legal}</p>
          <p>{business.address}, {business.cap}</p>
          <p>
            <a className="link-draw" href={business.phoneHref}>{business.phone}</a> ·{" "}
            <a className="link-draw" href={`mailto:${business.email}`}>{business.email}</a> ·{" "}
            <a className="link-draw" href={business.facebook}>Facebook</a>
          </p>
        </div>
        <p className="sm:text-right">
          Anteprima · non indicizzata
          <br />
          Proposta di Alpwise Studio
        </p>
      </div>
      <p className={`${wrap} mt-10 text-xs text-muted/70`}>
        Foto freni: 4300streetcar, CC BY 4.0, via Wikimedia Commons.
      </p>
    </footer>
  );
}
