import type { Metadata } from "next";
import { business, hours } from "../content";
import { wrap, Eyebrow, PhoneIcon, WhatsAppIcon, SiteHeader, SiteFooter } from "../site";
import { QuoteForm } from "./quote-form";

export const metadata: Metadata = {
  title: "Richiedi un preventivo | Aspesi Car Service Gallarate",
  description:
    "Chiedi un preventivo all'officina Aspesi Car Service di Gallarate: tagliando, freni, distribuzione, clima, gomme, GPL.",
  robots: { index: false, follow: false },
};

export default function RichiediPreventivo() {
  const officina = hours.find((h) => h.what === "Officina");
  return (
    <>
      <SiteHeader />
      <main id="contenuto">
        <section data-no-reveal className="relative overflow-hidden pb-24 pt-32 sm:pb-32 sm:pt-40">
          <div className="glow pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
          <div className={`${wrap} relative grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
            <div>
              <Eyebrow>Officina multimarca</Eyebrow>
              <h1 className="display enter text-4xl sm:text-6xl">Richiedi un preventivo</h1>
              <p className="enter enter-2 mt-6 max-w-md text-muted">
                Lascia i tuoi dati, la targa e cosa va fatto: l&apos;officina ti ricontatta con il preventivo.
              </p>

              <dl className="enter enter-3 mt-10 border-t border-line text-sm">
                {officina && (
                  <div className="flex justify-between gap-6 border-b border-line py-4">
                    <dt className="font-semibold">Officina</dt>
                    <dd className="text-right text-muted">
                      {officina.when}
                      <br />
                      {officina.extra}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between gap-6 border-b border-line py-4">
                  <dt className="font-semibold">Dove</dt>
                  <dd className="text-right text-muted">
                    Via Schuster, {business.city}
                  </dd>
                </div>
              </dl>

              <p className="enter enter-3 mt-10 text-sm text-muted">Preferisci parlarne subito?</p>
              <div className="enter enter-3 mt-4 flex flex-col gap-3 sm:flex-row">
                <a href={business.phoneHref} className="btn btn-ghost">
                  <PhoneIcon /> {business.phone}
                </a>
                <a href={business.whatsappHref} className="btn btn-ghost">
                  <WhatsAppIcon /> WhatsApp
                </a>
              </div>
            </div>

            <div className="enter enter-2">
              <QuoteForm />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
