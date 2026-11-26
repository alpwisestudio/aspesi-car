import Image from "next/image";
import { business, revisione, services, history, hours } from "./content";
import { HeroDim } from "./hero-dim";
import Link from "next/link";
import { wrap, PhoneIcon, WhatsAppIcon, Eyebrow, SiteHeader, SiteFooter } from "./site";

import officina from "@/assets/photos/officina-ponte.jpg";
import linea from "@/assets/photos/linea-revisione.jpg";
import olio from "@/assets/photos/cambio-olio.jpg";
import motore from "@/assets/photos/motore-distribuzione.jpg";
import freni from "@/assets/photos/freni.jpg";
import sede from "@/assets/photos/sede-drone.jpg";

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="contenuto">
        {/* ── Hero ────────────────────────────────────── */}
        <section className="hero relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-16">
          <HeroDim />
          <div className="glow pointer-events-none absolute inset-0 hidden xl:left-1/3 xl:block" aria-hidden="true" />
          <div className={`${wrap} relative z-10 py-10 text-center xl:py-0 xl:text-left`}>
            <p className="enter mb-5 text-sm text-muted">
              Centro revisioni autorizzato DEKRA · Officina dal {business.founded}
            </p>
            <h1 className="display enter text-[2.6rem] sm:text-6xl xl:max-w-[40rem] xl:text-[4.6rem]">
              Revisione auto e moto
              <br />
              <span className="text-brand-bright">a Gallarate</span>
            </h1>
            <p className="enter enter-2 mx-auto mt-6 max-w-xl text-base text-muted sm:text-lg xl:mx-0 xl:max-w-md">
              Senza appuntamento, anche il sabato mattina. €&nbsp;{revisione.price} tutto compreso, la
              tariffa fissata dal Ministero.
            </p>
            <div className="enter enter-3 mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row xl:justify-start">
              <Link href="/richiedi-preventivo" className="btn btn-primary w-full sm:w-auto">
                Richiedi preventivo <span className="arrow" aria-hidden="true">→</span>
              </Link>
              <a href={business.phoneHref} className="btn btn-ghost w-full sm:w-auto">
                <PhoneIcon /> Chiama {business.phone}
              </a>
            </div>
          </div>

          {/* Sotto i 1280px: sfondo fisso (ancorato allo schermo) ritagliato dalla hero con clip-path */}
          <div className="hero-photo enter fixed inset-x-0 top-0 h-[100lvh] xl:absolute xl:inset-y-0 xl:left-auto xl:right-0 xl:h-auto xl:w-[58%]">
            <Image
              src={officina}
              alt="Una Jeep sul ponte sollevatore nell'officina Aspesi a Gallarate"
              fill
              preload
              sizes="(max-width: 1280px) 100vw, 58vw"
              className="object-cover object-[40%_30%] sm:object-[45%_25%] xl:object-[40%_50%]"
            />
            <div className="hero-dim" aria-hidden="true" />
          </div>
        </section>

        {/* ── Revisione ───────────────────────────────── */}
        <section id="revisione" className="py-24 sm:py-32">
          <div className={`${wrap} grid items-stretch gap-12 lg:grid-cols-2 lg:gap-16`}>
            <div>
              <Eyebrow>Centro revisioni DEKRA</Eyebrow>
              <h2 className="display text-4xl sm:text-5xl">
                Arrivi, fai la revisione, riparti
              </h2>
              <p className="mt-6 max-w-md text-muted">
                Dal 2011 siamo centro autorizzato DEKRA. Porti l&apos;auto o la moto in Via
                Schuster, facciamo la revisione sulla nostra linea e riparti con l&apos;esito.
              </p>

              <div className="card mt-10 p-6 sm:p-7">
                <div className="flex items-end justify-between gap-4">
                  <p className="text-sm text-muted">Revisione auto e moto</p>
                  <p className="display whitespace-nowrap text-4xl text-ink sm:text-5xl">€&nbsp;{revisione.price}</p>
                </div>
                <dl className="mt-5 space-y-2 border-t border-line pt-5 text-sm">
                  {revisione.breakdown.map((b) => (
                    <div key={b.label} className="flex justify-between">
                      <dt className="text-muted">{b.label}</dt>
                      <dd>{b.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="photo-zoom relative aspect-[4/3] overflow-hidden border border-line lg:aspect-auto">
              <Image
                src={linea}
                alt="Controllo sotto scocca di un'auto sulla linea di revisione DEKRA"
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover object-[40%_50%]"
              />
            </div>
          </div>

          <ul className={`${wrap} mt-14 grid gap-4 sm:grid-cols-3`}>
            {revisione.facts.map((f) => (
              <li key={f.k} className="card p-6">
                <h3 className="display text-lg">{f.k}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{f.v}</p>
              </li>
            ))}
          </ul>
          <p className={`${wrap} mt-6 text-sm text-muted`}>{revisione.note}</p>
        </section>

        {/* ── Officina ────────────────────────────────── */}
        <section id="officina" className="border-t border-line py-24 sm:py-32">
          <div className={wrap}>
            <Eyebrow>Officina multimarca</Eyebrow>
            <h2 className="display max-w-3xl text-4xl sm:text-5xl">
              Cosa facciamo in officina
            </h2>

            <div className="mt-12 grid gap-4 md:grid-cols-2">
              <article className="card card-hover photo-zoom overflow-hidden">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={olio} alt="Olio motore versato nel bocchettone durante un tagliando" fill sizes="(max-width: 768px) 100vw, 600px" className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="display text-xl">{services[0].title}</h3>
                  <p className="mt-2 text-sm text-muted">{services[0].text}</p>
                </div>
              </article>

              <article className="card card-hover photo-zoom overflow-hidden">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={motore} alt="Cinghia di distribuzione e pulegge di un motore aperto" fill sizes="(max-width: 768px) 100vw, 600px" className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="display text-xl">{services[2].title}</h3>
                  <p className="mt-2 text-sm text-muted">{services[2].text}</p>
                </div>
              </article>

              <article className="card card-hover photo-zoom overflow-hidden">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={freni} alt="Ruota smontata con disco e pinza del freno in vista" fill sizes="(max-width: 768px) 100vw, 600px" className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="display text-xl">{services[3].title}</h3>
                  <p className="mt-2 text-sm text-muted">{services[3].text}</p>
                </div>
              </article>

              <a
                href={business.whatsappHref}
                className="card card-cta flex flex-col justify-between gap-10 !border-brand !bg-none !bg-brand p-7 text-white"
              >
                <h3 className="display text-2xl sm:text-3xl">
                  Chiedi un preventivo su WhatsApp
                </h3>
                <div>
                  <p className="max-w-sm text-white/85">
                    Scrivi modello, targa e cosa non va.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold">
                    <WhatsAppIcon /> {business.whatsapp} <span className="arrow" aria-hidden="true">→</span>
                  </span>
                </div>
              </a>
            </div>

            <ul className="mt-14 grid border-t border-line sm:grid-cols-2 lg:grid-cols-3">
              {services
                .filter((_, i) => ![0, 2, 3].includes(i))
                .map((s) => (
                  <li key={s.title} className="border-b border-line py-5 sm:pr-8">
                    <h3 className="font-semibold">{s.title}</h3>
                    <p className="mt-1 text-sm text-muted">{s.text}</p>
                  </li>
                ))}
            </ul>
          </div>
        </section>

        {/* ── Storia ──────────────────────────────────── */}
        <section id="storia" className="relative overflow-hidden border-t border-line py-24 sm:py-32">
          <div className="glow pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
          <div className={`${wrap} relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16`}>
            <div>
              <Eyebrow>Chi siamo</Eyebrow>
              <h2 className="display text-4xl sm:text-5xl">Una famiglia in officina dal 1999</h2>
              <p className="mt-6 max-w-md text-muted">
                L&apos;officina l&apos;hanno aperta {business.founders}. Oggi ci lavorano anche i
                loro figli.
              </p>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2">
              {history.map((h) => (
                <li key={h.year} className="card p-6">
                  <p className="display text-3xl text-brand-bright">{h.year}</p>
                  <h3 className="mt-4 font-semibold">{h.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{h.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Orari e sede ────────────────────────────── */}
        <section id="orari" className="border-t border-line py-24 sm:py-32">
          <div className={`${wrap} grid gap-12 lg:grid-cols-2 lg:gap-16`}>
            <div>
              <Eyebrow>Orari e sede</Eyebrow>
              <h2 className="display text-4xl sm:text-5xl">Ci trovi in Via Schuster</h2>
              <address className="mt-6 not-italic text-muted">
                {business.address}
                <br />
                {business.cap}
              </address>

              <dl className="mt-10 border-t border-line">
                {hours.map((h) => (
                  <div key={h.what} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[1fr_auto] sm:gap-6">
                    <dt className="font-semibold">{h.what}</dt>
                    <dd className="text-sm text-muted sm:text-right">
                      {h.when}
                      <br />
                      {h.extra}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={business.mapsUrl} className="btn btn-primary">Apri in Google Maps</a>
                <a href={`mailto:${business.emailRevisioni}`} className="btn btn-ghost">
                  Scrivi una email
                </a>
              </div>
            </div>

            <div className="photo-zoom relative min-h-[320px] overflow-hidden border border-line">
              <Image
                src={sede}
                alt="Vista dall'alto della sede Aspesi Car Service in Via Schuster a Gallarate"
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover object-[35%_50%]"
              />
            </div>
          </div>
        </section>

        {/* ── Chiusura ────────────────────────────────── */}
        <section className="relative overflow-hidden border-t border-line py-28 text-center sm:py-36">
          <div className="glow pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className={`${wrap} relative`}>
            <h2 className="display mx-auto max-w-4xl text-4xl sm:text-6xl">
              Revisione scaduta?
              <br />
              <span className="text-brand-bright">Passa oggi.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-md text-muted">
              Linea revisioni aperta dal lunedì al venerdì fino alle 18, il sabato fino alle 12.
            </p>
            <a href={business.phoneHref} className="btn btn-primary mt-8">
              <PhoneIcon /> Chiama {business.phone}
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
