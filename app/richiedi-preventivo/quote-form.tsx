"use client";

import { useActionState, useEffect, useRef } from "react";
import { requestQuote, type Fields, type QuoteState } from "./actions";

const initialState: QuoteState = {
  status: "idle",
  values: { nome: "", cognome: "", email: "", telefono: "", targa: "", intervento: "" },
  errors: {},
};

type FieldProps = {
  name: keyof Fields;
  label: string;
  state: QuoteState;
  type?: string;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  placeholder?: string;
  className?: string;
};

function Field({ name, label, state, type = "text", autoComplete, inputMode, placeholder, className = "" }: FieldProps) {
  const error = state.errors[name];
  const id = `f-${name}`;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        defaultValue={state.values[name]}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        className={`field ${name === "targa" ? "uppercase tracking-widest" : ""}`}
      />
      {error && (
        <p id={`${id}-err`} className="mt-2 text-sm text-[#ff8a7a]">
          {error}
        </p>
      )}
    </div>
  );
}

export function QuoteForm() {
  const [state, formAction, pending] = useActionState(requestQuote, initialState);
  const statusRef = useRef<HTMLDivElement>(null);

  // porta lo sguardo sul primo errore o sul messaggio
  useEffect(() => {
    if (state.status === "error" && Object.keys(state.errors).length) {
      const first = Object.keys(state.errors)[0];
      document.getElementById(`f-${first}`)?.focus();
    } else if (state.status !== "idle") {
      statusRef.current?.focus();
    }
  }, [state]);

  if (state.status === "sent") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="card p-8 outline-none">
        <p className="display text-2xl text-brand-bright">Richiesta inviata</p>
        <p className="mt-4 text-muted">
          L&apos;officina ha ricevuto la tua richiesta e ti ricontatterà al numero o all&apos;email che hai lasciato.
        </p>
      </div>
    );
  }

  const intervento = state.errors.intervento;

  return (
    <form action={formAction} noValidate className="card p-6 sm:p-8">
      {state.message && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role={state.status === "error" ? "alert" : "status"}
          className={`mb-6 border p-4 text-sm outline-none ${
            state.status === "error" ? "border-[#ff8a7a]/50 text-[#ffb3a8]" : "border-brand-bright/50 text-ink"
          }`}
        >
          {state.message}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="nome" label="Nome" state={state} autoComplete="given-name" />
        <Field name="cognome" label="Cognome" state={state} autoComplete="family-name" />
        <Field name="email" label="Email" type="email" state={state} autoComplete="email" inputMode="email" />
        <Field name="telefono" label="Telefono" type="tel" state={state} autoComplete="tel" inputMode="tel" />
        <Field name="targa" label="Targa" state={state} placeholder="AB123CD" autoComplete="off" className="sm:col-span-2 sm:max-w-[calc(50%-0.625rem)]" />

        <div className="sm:col-span-2">
          <label htmlFor="f-intervento" className="mb-2 block text-sm font-medium">
            Intervento richiesto
          </label>
          <textarea
            id="f-intervento"
            name="intervento"
            rows={5}
            required
            defaultValue={state.values.intervento}
            placeholder="Es. tagliando, rumore ai freni, spia motore accesa…"
            aria-invalid={intervento ? true : undefined}
            aria-describedby={intervento ? "f-intervento-err" : undefined}
            className="field resize-y"
          />
          {intervento && (
            <p id="f-intervento-err" className="mt-2 text-sm text-[#ff8a7a]">
              {intervento}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-sm text-muted">
            <input
              type="checkbox"
              name="privacy"
              className="check mt-0.5"
              aria-invalid={state.errors.privacy ? true : undefined}
              aria-describedby={state.errors.privacy ? "f-privacy-err" : undefined}
            />
            <span>
              Acconsento al trattamento dei dati per essere ricontattato, come descritto nell&apos;
              <a className="link-draw text-ink" href="https://www.aspesirevisioni.com/privacy">
                informativa privacy
              </a>
              .
            </span>
          </label>
          {state.errors.privacy && (
            <p id="f-privacy-err" className="mt-2 text-sm text-[#ff8a7a]">
              {state.errors.privacy}
            </p>
          )}
        </div>
      </div>

      <button type="submit" disabled={pending} className="btn btn-primary mt-8 w-full disabled:opacity-60 sm:w-auto">
        {pending ? "Invio in corso…" : "Invia la richiesta"}
        {!pending && <span className="arrow" aria-hidden="true">→</span>}
      </button>
    </form>
  );
}
