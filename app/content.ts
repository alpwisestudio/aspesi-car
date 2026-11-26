// Tutti i testi e i dati del sito in un posto solo.
// Fonti: aspesirevisioni.com (home, chi-siamo, servizi, contatti, centro-revisioni),
// scheda DEKRA del centro, revisioneauto.eu. Letti il 26.11.2026.
// Niente qui è inventato: ciò che è da confermare col titolare è segnato "DA CONFERMARE".

export const business = {
  name: "Aspesi Car Service",
  legal: "Car Service di Aspesi Claudio e Aspesi Gian Luigi s.n.c.",
  founded: 1999,
  founders: "Claudio e Gianluigi Aspesi",
  city: "Gallarate",
  address: "Via Beato Cardinale Ildefonso Schuster, 2",
  cap: "21013 Gallarate (VA)",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Car+Service+Aspesi+Via+Cardinale+Schuster+2+Gallarate",
  phone: "0331 777988",
  phoneHref: "tel:+390331777988",
  whatsapp: "375 633 6118",
  whatsappHref: "https://wa.me/393756336118",
  email: "info@aspesirevisioni.com",
  emailRevisioni: "revisioni@aspesirevisioni.com",
  facebook: "https://www.facebook.com/aspesirevisioni",
};

export const revisione = {
  price: "79,00",
  // revisioneauto.eu: ripartizione della tariffa ministeriale
  breakdown: [
    { label: "Tariffa ministeriale", value: "€ 54,95" },
    { label: "IVA", value: "€ 12,09" },
    { label: "Diritti e commissioni", value: "€ 11,96" },
  ],
  facts: [
    { k: "Senza appuntamento", v: "Ci si presenta e si fa. L'appuntamento è gradito, non obbligatorio." },
    { k: "Tre postazioni attive", v: "Linea revisioni per auto e moto, centro autorizzato DEKRA dal 2011." },
    { k: "Aperti il sabato", v: "Revisioni il sabato mattina dalle 8:00 alle 12:00." },
  ],
  note: "Presentati almeno un'ora prima della chiusura, salvo disponibilità.",
};

// Ordine come nel menu del sito attuale.
export const services = [
  { title: "Tagliando salva garanzia", text: "Manutenzione ordinaria secondo il piano del costruttore, senza perdere la garanzia." },
  { title: "Diagnosi computerizzata", text: "Lettura delle centraline e degli errori prima di toccare il motore." },
  { title: "Manutenzione straordinaria", text: "Distribuzione, frizione, sospensioni e riparazioni meccaniche." },
  { title: "Impianto frenante", text: "Dischi, pastiglie e controllo dell'impianto." },
  { title: "Climatizzazione", text: "Ricarica e controllo dell'impianto di climatizzazione." },
  { title: "Cambio gomme", text: "Montaggio e sostituzione pneumatici." },
  { title: "Impianti GPL", text: "Installazione GPL e sostituzione serbatoi GPL e metano." },
  { title: "Gancio traino", text: "Installazione del gancio traino." },
  { title: "Servizio flotte", text: "Manutenzione e revisioni per i veicoli aziendali." },
];

export const history = [
  { year: "1999", title: "Nasce l'officina", text: "Claudio e Gianluigi Aspesi aprono l'officina a Gallarate." },
  { year: "2011", title: "Linea revisioni DEKRA", text: "Prima linea di revisione auto e contratto con DEKRA Revisioni Italia." },
  { year: "2017", title: "ISO 9001:2015", text: "L'officina ottiene la certificazione di qualità ISO 9001:2015." },
  { year: "2021", title: "Rete Dedicar", text: "Rhiag Group sceglie l'officina per far crescere la rete multimarca Dedicar." },
];

// Orari dal sito aspesirevisioni.com (home). Sui portali esterni compaiono orari diversi: DA CONFERMARE.
export const hours = [
  { what: "Revisioni", when: "Lun–Ven 8:00–18:00 continuato", extra: "Sab 8:00–12:00" },
  { what: "Officina", when: "Lun–Ven 8:30–12:30", extra: "14:00–18:00" },
  { what: "Consegna e ritiro veicoli", when: "Lun–Ven 9:00–12:00", extra: "15:00–18:00" },
];
