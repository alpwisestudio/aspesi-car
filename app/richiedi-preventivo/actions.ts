"use server";

import { business } from "../content";

export type Fields = {
  nome: string;
  cognome: string;
  email: string;
  telefono: string;
  targa: string;
  intervento: string;
};

export type QuoteState = {
  status: "idle" | "error" | "sent" | "preview";
  values: Fields;
  errors: Partial<Record<keyof Fields | "privacy", string>>;
  message?: string;
};

const empty: Fields = { nome: "", cognome: "", email: "", telefono: "", targa: "", intervento: "" };

function read(form: FormData): Fields {
  const get = (k: keyof Fields) => String(form.get(k) ?? "").trim();
  return {
    nome: get("nome"),
    cognome: get("cognome"),
    email: get("email"),
    telefono: get("telefono"),
    targa: get("targa").toUpperCase().replace(/[\s-]/g, ""),
    intervento: get("intervento"),
  };
}

function validate(v: Fields, privacy: boolean): QuoteState["errors"] {
  const e: QuoteState["errors"] = {};
  if (!v.nome) e.nome = "Scrivi il tuo nome.";
  if (!v.cognome) e.cognome = "Scrivi il tuo cognome.";
  if (!v.email) e.email = "Scrivi la tua email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = "Questa email non sembra corretta.";
  if (!v.telefono) e.telefono = "Scrivi un numero per richiamarti.";
  else if (v.telefono.replace(/\D/g, "").length < 6 || /[^\d\s+()./-]/.test(v.telefono))
    e.telefono = "Questo numero non sembra corretto.";
  // auto (AB123CD), moto (AB12345) e targhe più vecchie: 5–8 lettere e cifre
  if (!v.targa) e.targa = "Scrivi la targa del veicolo.";
  else if (!/^[A-Z0-9]{5,8}$/.test(v.targa)) e.targa = "Controlla la targa: solo lettere e numeri, es. AB123CD.";
  if (v.intervento.length < 10) e.intervento = "Descrivi in poche parole cosa va fatto.";
  if (!privacy) e.privacy = "Serve il consenso per poterti ricontattare.";
  return e;
}

export async function requestQuote(_prev: QuoteState, form: FormData): Promise<QuoteState> {
  const values = read(form);
  const errors = validate(values, form.get("privacy") === "on");
  if (Object.keys(errors).length) return { status: "error", values, errors };

  const key = process.env.RESEND_API_KEY;
  const to = process.env.PREVENTIVI_TO;
  const from = process.env.PREVENTIVI_FROM;

  // Anteprima: senza chiavi il modulo non invia nulla, e lo dice.
  if (!key || !to || !from) {
    return {
      status: "preview",
      values,
      errors: {},
      message: `Questa è un'anteprima: il modulo non è ancora collegato alla posta dell'officina. Per un preventivo oggi chiama il ${business.phone}.`,
    };
  }

  const text = [
    `Nome: ${values.nome} ${values.cognome}`,
    `Email: ${values.email}`,
    `Telefono: ${values.telefono}`,
    `Targa: ${values.targa}`,
    "",
    "Intervento richiesto:",
    values.intervento,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to,
        reply_to: values.email,
        subject: `Richiesta preventivo · ${values.targa} · ${values.nome} ${values.cognome}`,
        text,
      }),
    });
    if (!res.ok) throw new Error(String(res.status));
  } catch {
    return {
      status: "error",
      values,
      errors: {},
      message: `Non siamo riusciti a inviare la richiesta. Riprova tra poco o chiama il ${business.phone}.`,
    };
  }

  return { status: "sent", values: empty, errors: {} };
}
