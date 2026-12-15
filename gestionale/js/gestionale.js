const STORAGE_KEY = "velvet-gestionale-v1";

const today = new Date();
const dateOffset = (days) => {
  const date = new Date(today);
  date.setDate(date.getDate() + days);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
};

const definitions = {
  clients: {
    label: "Clienti",
    singular: "cliente",
    description: "Gestisci i contatti, le aziende e le informazioni dei tuoi clienti.",
    fields: [
      { key: "name", label: "Nome / ragione sociale", required: true },
      { key: "email", label: "Email", type: "email" },
      { key: "phone", label: "Telefono", type: "tel" },
      { key: "city", label: "Città" },
      { key: "vat", label: "Partita IVA / codice fiscale" },
      { key: "notes", label: "Note", type: "textarea" },
    ],
    rows: [
      { name: "Villa Magnolia", email: "eventi@villamagnolia.it", phone: "+39 02 555 0142", city: "Milano", vat: "IT09234560961", notes: "Location per eventi privati" },
      { name: "Studio Bernardi", email: "segreteria@studiobernardi.it", phone: "+39 02 555 0180", city: "Monza", vat: "IT07890120965", notes: "Eventi aziendali" },
      { name: "Giulia Riva", email: "giulia.riva@example.it", phone: "+39 333 123 4567", city: "Como", vat: "", notes: "Matrimonio - contatto via email" },
    ],
  },
  suppliers: {
    label: "Fornitori",
    singular: "fornitore",
    description: "Raccogli i riferimenti commerciali e i termini di acquisto.",
    fields: [
      { key: "name", label: "Ragione sociale", required: true },
      { key: "category", label: "Categoria" },
      { key: "email", label: "Email", type: "email" },
      { key: "phone", label: "Telefono", type: "tel" },
      { key: "vat", label: "Partita IVA" },
      { key: "terms", label: "Termini di pagamento" },
    ],
    rows: [
      { name: "Distribuzione Lombarda", category: "Beverage", email: "ordini@distribuzionelombarda.it", phone: "+39 02 555 0210", vat: "IT06781230962", terms: "30 giorni" },
      { name: "Vetro & Co.", category: "Materiali e packaging", email: "commerciale@vetroecco.it", phone: "+39 039 555 0141", vat: "IT03456120967", terms: "Bonifico 15 giorni" },
    ],
  },
  employees: {
    label: "Dipendenti e staff",
    singular: "membro dello staff",
    description: "Tieni a portata di mano i recapiti, i ruoli e la disponibilità dello staff.",
    fields: [
      { key: "name", label: "Nome completo", required: true },
      { key: "role", label: "Ruolo" },
      { key: "phone", label: "Telefono", type: "tel" },
      { key: "email", label: "Email", type: "email" },
      { key: "availability", label: "Disponibilità" },
      { key: "status", label: "Stato", type: "select", options: ["Attivo", "In pausa", "Non attivo"] },
    ],
    rows: [
      { name: "Marco Villa", role: "Bartender", phone: "+39 333 400 1234", email: "marco@example.it", availability: "Weekend", status: "Attivo" },
      { name: "Sofia Conti", role: "Responsabile eventi", phone: "+39 333 400 5678", email: "sofia@example.it", availability: "Flessibile", status: "Attivo" },
    ],
  },
  events: {
    label: "Eventi e richieste",
    singular: "evento",
    description: "Organizza richieste, date, location e stato di ogni evento.",
    fields: [
      { key: "name", label: "Nome evento", required: true },
      { key: "client", label: "Cliente" },
      { key: "date", label: "Data", type: "date", required: true },
      { key: "location", label: "Location" },
      { key: "guests", label: "Numero ospiti", type: "number", min: "0" },
      { key: "type", label: "Tipologia" },
      { key: "status", label: "Stato", type: "select", options: ["Nuovo", "In trattativa", "Confermato", "Completato", "Annullato"] },
    ],
    rows: [
      { name: "Matrimonio Riva", client: "Giulia Riva", date: dateOffset(18), location: "Villa Magnolia", guests: 120, type: "Matrimonio", status: "Confermato" },
      { name: "Summer party", client: "Studio Bernardi", date: dateOffset(32), location: "Terrazza Porta Nuova", guests: 85, type: "Aziendale", status: "In trattativa" },
      { name: "Compleanno Elena", client: "Villa Magnolia", date: dateOffset(45), location: "Giardino Magnolia", guests: 60, type: "Festa privata", status: "Nuovo" },
    ],
  },
  quotes: {
    label: "Preventivi",
    singular: "preventivo",
    description: "Prepara offerte commerciali e monitora scadenze e approvazioni.",
    fields: [
      { key: "number", label: "Numero preventivo", required: true },
      { key: "client", label: "Cliente" },
      { key: "event", label: "Evento" },
      { key: "date", label: "Data emissione", type: "date" },
      { key: "validUntil", label: "Valido fino al", type: "date" },
      { key: "amount", label: "Importo (€)", type: "number", min: "0", step: "0.01" },
      { key: "status", label: "Stato", type: "select", options: ["Bozza", "Inviato", "Accettato", "Rifiutato", "Scaduto"] },
    ],
    rows: [
      { number: "PREV-2026-014", client: "Giulia Riva", event: "Matrimonio Riva", date: dateOffset(-2), validUntil: dateOffset(28), amount: 2480, status: "Accettato" },
      { number: "PREV-2026-015", client: "Studio Bernardi", event: "Summer party", date: dateOffset(-1), validUntil: dateOffset(13), amount: 1720, status: "Inviato" },
    ],
  },
  contracts: {
    label: "Contratti",
    singular: "contratto",
    description: "Registra accordi, riferimenti ai preventivi e stato delle firme.",
    fields: [
      { key: "number", label: "Numero contratto", required: true },
      { key: "client", label: "Cliente" },
      { key: "event", label: "Evento" },
      { key: "date", label: "Data stipula", type: "date" },
      { key: "amount", label: "Importo concordato (€)", type: "number", min: "0", step: "0.01" },
      { key: "deposit", label: "Acconto (€)", type: "number", min: "0", step: "0.01" },
      { key: "status", label: "Stato", type: "select", options: ["Da firmare", "Firmato", "Completato", "Annullato"] },
    ],
    rows: [
      { number: "CONT-2026-008", client: "Giulia Riva", event: "Matrimonio Riva", date: dateOffset(-1), amount: 2480, deposit: 744, status: "Firmato" },
    ],
  },
  products: {
    label: "Prodotti",
    singular: "prodotto",
    description: "Gestisci il catalogo, i prezzi di vendita e le categorie beverage.",
    fields: [
      { key: "name", label: "Nome prodotto", required: true },
      { key: "category", label: "Categoria" },
      { key: "sku", label: "Codice SKU" },
      { key: "unit", label: "Unità di misura" },
      { key: "cost", label: "Costo unitario (€)", type: "number", min: "0", step: "0.01" },
      { key: "price", label: "Prezzo di vendita (€)", type: "number", min: "0", step: "0.01" },
    ],
    rows: [
      { name: "Gin London Dry", category: "Spirits", sku: "GIN-001", unit: "Bottiglia 70 cl", cost: 18.5, price: 42 },
      { name: "Prosecco DOC", category: "Vini e bollicine", sku: "VIN-014", unit: "Bottiglia 75 cl", cost: 7.2, price: 18 },
      { name: "Acqua naturale", category: "Analcolici", sku: "WAT-001", unit: "Bottiglia 75 cl", cost: 0.32, price: 2.5 },
      { name: "Bicchiere highball", category: "Attrezzatura", sku: "ATT-030", unit: "Pezzo", cost: 2.1, price: 5.5 },
    ],
  },
  inventory: {
    label: "Magazzino",
    singular: "articolo di magazzino",
    description: "Controlla giacenze, scorte minime e ubicazione degli articoli.",
    fields: [
      { key: "name", label: "Articolo", required: true },
      { key: "sku", label: "Codice SKU" },
      { key: "quantity", label: "Giacenza", type: "number", min: "0" },
      { key: "minimum", label: "Scorta minima", type: "number", min: "0" },
      { key: "unit", label: "Unità" },
      { key: "location", label: "Ubicazione" },
      { key: "updated", label: "Ultimo aggiornamento", type: "date" },
    ],
    rows: [
      { name: "Gin London Dry", sku: "GIN-001", quantity: 18, minimum: 8, unit: "bottiglie", location: "Scaffale A1", updated: dateOffset(-1) },
      { name: "Prosecco DOC", sku: "VIN-014", quantity: 6, minimum: 12, unit: "bottiglie", location: "Scaffale B2", updated: dateOffset(-2) },
      { name: "Acqua naturale", sku: "WAT-001", quantity: 48, minimum: 24, unit: "bottiglie", location: "Deposito", updated: dateOffset(-1) },
      { name: "Bicchiere highball", sku: "ATT-030", quantity: 36, minimum: 20, unit: "pezzi", location: "Scaffale C1", updated: dateOffset(-7) },
    ],
  },
  purchases: {
    label: "Ordini fornitori",
    singular: "ordine fornitore",
    description: "Segui ordini in entrata, date di consegna e stato dei pagamenti.",
    fields: [
      { key: "number", label: "Numero ordine", required: true },
      { key: "supplier", label: "Fornitore" },
      { key: "date", label: "Data ordine", type: "date" },
      { key: "delivery", label: "Consegna prevista", type: "date" },
      { key: "amount", label: "Importo (€)", type: "number", min: "0", step: "0.01" },
      { key: "status", label: "Stato", type: "select", options: ["Da inviare", "Inviato", "In consegna", "Ricevuto", "Annullato"] },
    ],
    rows: [
      { number: "ORD-2026-021", supplier: "Distribuzione Lombarda", date: dateOffset(-2), delivery: dateOffset(2), amount: 386.4, status: "In consegna" },
    ],
  },
  invoices: {
    label: "Fatturazione",
    singular: "fattura",
    description: "Annota fatture emesse e ricevute, scadenze e pagamenti. Non invia fatture elettroniche.",
    fields: [
      { key: "number", label: "Numero documento", required: true },
      { key: "type", label: "Tipo", type: "select", options: ["Emessa", "Ricevuta"] },
      { key: "client", label: "Cliente / fornitore" },
      { key: "date", label: "Data documento", type: "date" },
      { key: "dueDate", label: "Scadenza", type: "date" },
      { key: "amount", label: "Totale (€)", type: "number", min: "0", step: "0.01" },
      { key: "status", label: "Stato", type: "select", options: ["Da pagare", "Pagata", "Scaduta", "Bozza"] },
    ],
    rows: [
      { number: "FAT-2026-032", type: "Emessa", client: "Villa Magnolia", date: dateOffset(-8), dueDate: dateOffset(22), amount: 900, status: "Da pagare" },
      { number: "FAT-2026-031", type: "Emessa", client: "Giulia Riva", date: dateOffset(-10), dueDate: dateOffset(-2), amount: 744, status: "Pagata" },
      { number: "FAT-2026-029", type: "Ricevuta", client: "Distribuzione Lombarda", date: dateOffset(-7), dueDate: dateOffset(8), amount: 386.4, status: "Da pagare" },
    ],
  },
  payments: {
    label: "Incassi e pagamenti",
    singular: "movimento",
    description: "Tieni traccia dei movimenti, delle modalità e dei riferimenti contabili.",
    fields: [
      { key: "date", label: "Data", type: "date", required: true },
      { key: "description", label: "Descrizione", required: true },
      { key: "direction", label: "Movimento", type: "select", options: ["Incasso", "Pagamento"] },
      { key: "method", label: "Metodo", type: "select", options: ["Bonifico", "Carta", "Contanti", "Altro"] },
      { key: "reference", label: "Riferimento documento" },
      { key: "amount", label: "Importo (€)", type: "number", min: "0", step: "0.01" },
      { key: "status", label: "Stato", type: "select", options: ["Registrato", "Da riconciliare"] },
    ],
    rows: [
      { date: dateOffset(-1), description: "Acconto matrimonio Riva", direction: "Incasso", method: "Bonifico", reference: "CONT-2026-008", amount: 744, status: "Registrato" },
    ],
  },
  expenses: {
    label: "Spese",
    singular: "spesa",
    description: "Classifica i costi operativi e conserva i riferimenti ai giustificativi.",
    fields: [
      { key: "date", label: "Data", type: "date", required: true },
      { key: "description", label: "Descrizione", required: true },
      { key: "category", label: "Categoria", type: "select", options: ["Acquisti beverage", "Personale", "Trasporti", "Attrezzatura", "Marketing", "Altro"] },
      { key: "supplier", label: "Fornitore" },
      { key: "amount", label: "Importo (€)", type: "number", min: "0", step: "0.01" },
      { key: "reference", label: "Documento / nota" },
    ],
    rows: [
      { date: dateOffset(-7), description: "Rifornimento beverage", category: "Acquisti beverage", supplier: "Distribuzione Lombarda", amount: 386.4, reference: "FAT-2026-029" },
      { date: dateOffset(-12), description: "Materiali monouso", category: "Acquisti beverage", supplier: "Vetro & Co.", amount: 124.5, reference: "DDT 1184" },
    ],
  },
  accounting: {
    label: "Contabilità e IVA",
    singular: "registrazione",
    description: "Riepilogo gestionale dei documenti e dei flussi. Non sostituisce la contabilità fiscale.",
    fields: [
      { key: "date", label: "Data registrazione", type: "date", required: true },
      { key: "description", label: "Descrizione", required: true },
      { key: "account", label: "Conto / categoria" },
      { key: "document", label: "Documento" },
      { key: "taxRate", label: "Aliquota IVA (%)", type: "number", min: "0", step: "0.1" },
      { key: "amount", label: "Importo imponibile (€)", type: "number", min: "0", step: "0.01" },
      { key: "status", label: "Stato", type: "select", options: ["Da verificare", "Registrato"] },
    ],
    rows: [
      { date: dateOffset(-8), description: "Fattura vendita evento aziendale", account: "Ricavi servizi", document: "FAT-2026-032", taxRate: 22, amount: 737.7, status: "Da verificare" },
      { date: dateOffset(-7), description: "Acquisto beverage", account: "Costi acquisti", document: "FAT-2026-029", taxRate: 22, amount: 316.72, status: "Da verificare" },
    ],
  },
  equipment: {
    label: "Attrezzature",
    singular: "attrezzatura",
    description: "Monitora la dotazione, lo stato e la manutenzione delle attrezzature.",
    fields: [
      { key: "name", label: "Attrezzatura", required: true },
      { key: "code", label: "Codice inventario" },
      { key: "quantity", label: "Quantità", type: "number", min: "0" },
      { key: "condition", label: "Condizioni", type: "select", options: ["Ottime", "Buone", "Da controllare", "Da riparare"] },
      { key: "location", label: "Ubicazione" },
      { key: "maintenance", label: "Prossima manutenzione", type: "date" },
    ],
    rows: [
      { name: "Bancone mobile", code: "ATT-001", quantity: 2, condition: "Buone", location: "Deposito", maintenance: dateOffset(60) },
      { name: "Shaker professionale", code: "ATT-018", quantity: 8, condition: "Ottime", location: "Cassetta bar", maintenance: dateOffset(90) },
    ],
  },
  agenda: {
    label: "Agenda",
    singular: "appuntamento",
    description: "Organizza sopralluoghi, riunioni, scadenze e appuntamenti del team.",
    fields: [
      { key: "title", label: "Titolo", required: true },
      { key: "date", label: "Data", type: "date", required: true },
      { key: "time", label: "Ora", type: "time" },
      { key: "type", label: "Categoria", type: "select", options: ["Sopralluogo", "Appuntamento", "Consegna", "Scadenza", "Altro"] },
      { key: "related", label: "Evento / referente" },
      { key: "notes", label: "Note", type: "textarea" },
    ],
    rows: [
      { title: "Sopralluogo Villa Magnolia", date: dateOffset(3), time: "15:30", type: "Sopralluogo", related: "Matrimonio Riva", notes: "Verificare accesso e punto corrente" },
      { title: "Invio proposta Summer party", date: dateOffset(5), time: "10:00", type: "Scadenza", related: "Studio Bernardi", notes: "" },
    ],
  },
  tasks: {
    label: "Attività",
    singular: "attività",
    description: "Assegna e segui le attività operative e le relative scadenze.",
    fields: [
      { key: "title", label: "Attività", required: true },
      { key: "assignee", label: "Responsabile" },
      { key: "dueDate", label: "Scadenza", type: "date" },
      { key: "priority", label: "Priorità", type: "select", options: ["Bassa", "Normale", "Alta", "Urgente"] },
      { key: "status", label: "Stato", type: "select", options: ["Da fare", "In corso", "Completata", "In attesa"] },
      { key: "notes", label: "Note", type: "textarea" },
    ],
    rows: [
      { title: "Confermare menu cocktail", assignee: "Marco Villa", dueDate: dateOffset(5), priority: "Alta", status: "In corso", notes: "Inviare selezione al cliente" },
      { title: "Verificare scorte prosecco", assignee: "Sofia Conti", dueDate: dateOffset(1), priority: "Normale", status: "Da fare", notes: "" },
    ],
  },
};

const initialData = Object.fromEntries(
  Object.entries(definitions).map(([key, definition]) => [
    key,
    definition.rows.map((row) => ({ id: makeId(), ...row })),
  ]),
);

function cloneInitialData() {
  return Object.fromEntries(Object.entries(initialData).map(([key, rows]) => [key, rows.map((row) => ({ ...row }))]));
}

function makeId() {
  return globalThis.crypto && typeof globalThis.crypto.randomUUID === "function"
    ? globalThis.crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function readData() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === null) return cloneInitialData();
    const parsed = JSON.parse(saved);
    for (const key of Object.keys(definitions)) {
      if (!Array.isArray(parsed[key])) throw new Error(`Archivio non valido: sezione "${key}" mancante.`);
    }
    return parsed;
  } catch (error) {
    showNotice(`Impossibile leggere l'archivio locale: ${error.message}. I dati iniziali sono disponibili solo in memoria.`, true);
    return cloneInitialData();
  }
}

const content = document.querySelector("[data-view-content]");
const dialog = document.querySelector("[data-record-dialog]");
const form = document.querySelector("[data-record-form]");
const fieldsContainer = document.querySelector("[data-record-fields]");
const notice = document.querySelector("[data-storage-notice]");
const searchInput = document.querySelector("[data-global-search]");
const importFile = document.querySelector("[data-import-file]");
let data = readData();
let activeView = content.dataset.view;
let query = "";
let editingId = null;
let editingSection = null;

document.querySelector("[data-sidebar-toggle]").setAttribute("aria-expanded", String(window.innerWidth > 760));

function showNotice(message, isError = false) {
  if (!notice) return;
  notice.textContent = message;
  notice.classList.toggle("is-error", isError);
  notice.hidden = false;
}

function saveData() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    if (!notice.hidden) notice.hidden = true;
    return true;
  } catch (error) {
    showNotice(`Salvataggio non riuscito: ${error.message}. Le modifiche sono presenti solo in questa sessione.`, true);
    return false;
  }
}

function formatCurrency(value) {
  return new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" }).format(Number(value) || 0);
}

function formatDate(value) {
  if (!value) return "—";
  const parsed = new Date(`${value}T00:00:00`);
  return Number.isNaN(parsed.getTime()) ? escapeHtml(value) : new Intl.DateTimeFormat("it-IT").format(parsed);
}

function statusClass(value) {
  const status = String(value).toLocaleLowerCase("it");
  if (/pagat|completat|firmat|confermat|registrat|accettat|attivo|ottim/.test(status)) return "is-green";
  if (/scadut|annullat|rifiutat|riparar|urgente/.test(status)) return "is-red";
  if (/inviat|in corso|consegna|trattativa|attesa/.test(status)) return "is-blue";
  return "";
}

function statCard(label, value, note) {
  return `<article class="metric-card"><span class="metric-label">${escapeHtml(label)}</span><strong class="metric-value">${escapeHtml(value)}</strong><span class="metric-footnote">${escapeHtml(note)}</span></article>`;
}

function dashboardMarkup() {
  const confirmedEvents = data.events.filter((event) => ["Confermato", "In trattativa"].includes(event.status)).length;
  const unpaid = data.invoices
    .filter((invoice) => invoice.type === "Emessa" && invoice.status !== "Pagata")
    .reduce((sum, invoice) => sum + Number(invoice.amount || 0), 0);
  const lowStock = data.inventory.filter((item) => Number(item.quantity) <= Number(item.minimum)).length;
  const upcoming = data.events
    .filter((event) => event.date && event.date >= dateOffset(0) && event.status !== "Annullato")
    .sort((left, right) => left.date.localeCompare(right.date))
    .slice(0, 5);
  const list = upcoming.length
    ? upcoming.map((event) => `<div class="event-list-item">
        <span class="event-date">${escapeHtml(new Intl.DateTimeFormat("it-IT", { day: "2-digit", month: "short" }).format(new Date(`${event.date}T00:00:00`)))}</span>
        <span><strong>${escapeHtml(event.name)}</strong><small>${escapeHtml(event.client || "Cliente da definire")} · ${escapeHtml(event.location || "Location da definire")}</small></span>
        <span class="status-pill ${statusClass(event.status)}">${escapeHtml(event.status || "Da definire")}</span>
      </div>`).join("")
    : '<div class="empty-state">Nessun evento futuro in agenda. Aggiungi un evento per iniziare.</div>';
  return `<div class="page-heading">
      <div><p class="eyebrow">Benvenuto in Velvet</p><h1>Panoramica</h1><p class="page-description">La situazione di Velvet Catering Bar, a colpo d'occhio.</p></div>
      <div class="heading-actions"><a class="management-button primary" href="eventi.php?nuovo=1">＋ Nuovo evento</a></div>
    </div>
    <section class="metric-grid" aria-label="Indicatori principali">
      ${statCard("Eventi in programma", String(confirmedEvents), `${data.events.length} eventi e richieste totali`)}
      ${statCard("Clienti", String(data.clients.length), "contatti in anagrafica")}
      ${statCard("Fatture da incassare", formatCurrency(unpaid), "documenti emessi non pagati")}
      ${statCard("Articoli sotto scorta", String(lowStock), "controlla le giacenze minime")}
    </section>
    <div class="dashboard-grid">
      <section class="panel-card"><div class="panel-heading"><div><h2>Prossimi eventi</h2><p>Date e attività in programma</p></div><a class="table-action" href="eventi.php">Tutti gli eventi →</a></div><div class="event-list">${list}</div></section>
      <section class="panel-card"><div class="panel-heading"><div><h2>Accesso rapido</h2><p>Le operazioni più frequenti</p></div></div><div class="shortcuts">
        <a class="shortcut-button" href="clienti.php?nuovo=1"><span>＋ Aggiungi cliente</span><span>→</span></a>
        <a class="shortcut-button" href="preventivi.php?nuovo=1"><span>＋ Crea preventivo</span><span>→</span></a>
        <a class="shortcut-button" href="fatturazione.php?nuovo=1"><span>＋ Registra fattura</span><span>→</span></a>
        <a class="shortcut-button" href="magazzino.php"><span>▤ Controlla magazzino</span><span>→</span></a>
      </div></section>
    </div>`;
}

function reportsMarkup() {
  const invoiceIncome = data.invoices.filter((item) => item.type === "Emessa").reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const invoiceCosts = data.invoices.filter((item) => item.type === "Ricevuta").reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const expenses = data.expenses.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const quoteValue = data.quotes.filter((item) => item.status !== "Rifiutato").reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const sections = [
    ["Vendite e preventivi", [["Preventivi attivi", data.quotes.filter((item) => ["Bozza", "Inviato", "Accettato"].includes(item.status)).length], ["Valore preventivi attivi", formatCurrency(quoteValue)], ["Fatturato registrato", formatCurrency(invoiceIncome)]]],
    ["Costi e fornitori", [["Spese registrate", formatCurrency(expenses)], ["Fatture ricevute", formatCurrency(invoiceCosts)], ["Fornitori in anagrafica", data.suppliers.length]]],
    ["Operatività", [["Eventi complessivi", data.events.length], ["Attività aperte", data.tasks.filter((item) => item.status !== "Completata").length], ["Articoli sotto scorta", data.inventory.filter((item) => Number(item.quantity) <= Number(item.minimum)).length]]],
  ];
  return `<div class="page-heading"><div><p class="eyebrow">Numeri e andamento</p><h1>Report</h1><p class="page-description">Riepiloghi calcolati dai dati demo presenti nell'archivio locale.</p></div><div class="heading-actions"><button class="management-button secondary" type="button" data-action="export-all">Esporta archivio</button></div></div>
    <div class="report-grid">${sections.map(([title, lines]) => `<section class="report-card"><h2>${escapeHtml(title)}</h2>${lines.map(([label, value]) => `<div class="report-line"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`).join("")}</section>`).join("")}</div>
    <div class="management-notice" style="margin-top:18px">I totali hanno finalità organizzative e non sostituiscono registri contabili, calcolo fiscale o fatturazione elettronica.</div>`;
}

function settingsMarkup() {
  const recordCount = Object.values(data).reduce((sum, rows) => sum + rows.length, 0);
  return `<div class="page-heading"><div><p class="eyebrow">Preferenze e archivio</p><h1>Impostazioni e dati</h1><p class="page-description">Gestisci l'archivio dimostrativo del browser.</p></div></div>
    <section class="settings-card"><h2>Archivio gestionale locale</h2><p>Ci sono ${recordCount} schede nelle ${Object.keys(definitions).length} sezioni. I dati sono memorizzati soltanto in questo browser e non vengono sincronizzati né condivisi con altri utenti o dispositivi.</p><p>Esporta periodicamente una copia JSON. Non inserire dati personali reali o informazioni contabili riservate in questa demo. Per un uso aziendale servono database, backup, autorizzazioni e adempimenti fiscali adeguati.</p><div class="settings-actions"><button class="management-button primary" type="button" data-action="export-all">Scarica copia archivio (.json)</button><button class="management-button secondary" type="button" data-action="import">Ripristina da copia JSON</button><button class="management-button danger" type="button" data-action="reset">Ripristina dati demo</button></div></section>`;
}

function cellValue(field, value) {
  if (value === undefined || value === null || value === "") return "—";
  if (field.type === "date") return formatDate(value);
  if (field.type === "number" && (field.key === "amount" || field.key === "cost" || field.key === "price" || field.key === "deposit")) return formatCurrency(value);
  return escapeHtml(value);
}

function tableMarkup(section) {
  const definition = definitions[section];
  const normalizedQuery = query.trim().toLocaleLowerCase("it");
  const rows = data[section].filter((row) => !normalizedQuery || Object.values(row).some((value) => String(value).toLocaleLowerCase("it").includes(normalizedQuery)));
  const fields = definition.fields.slice(0, 5);
  ["amount", "price", "status"].forEach((key) => {
    const field = definition.fields.find((item) => item.key === key);
    if (field && !fields.includes(field)) fields.push(field);
  });
  return `<div class="table-card">
    <div class="table-toolbar"><p>${rows.length} ${rows.length === 1 ? "scheda" : "schede"}${normalizedQuery ? " corrispondenti" : " archiviate"}</p><button class="table-action" type="button" data-action="export">Esporta CSV</button></div>
    <div class="table-scroll"><table class="management-table"><thead><tr>${fields.map((field) => `<th scope="col">${escapeHtml(field.label)}</th>`).join("")}<th scope="col"><span class="visually-hidden">Azioni</span></th></tr></thead>
    <tbody>${rows.length ? rows.map((row) => `<tr data-record-id="${escapeHtml(row.id)}">${fields.map((field) => {
      const value = cellValue(field, row[field.key]);
      return `<td>${field.key === "status" ? `<span class="status-pill ${statusClass(row[field.key])}">${value}</span>` : value}</td>`;
    }).join("")}<td><div class="table-actions"><button class="table-action" type="button" data-action="edit" data-id="${escapeHtml(row.id)}">Modifica</button><button class="table-action" type="button" data-action="delete" data-id="${escapeHtml(row.id)}" aria-label="Elimina scheda">Elimina</button></div></td></tr>`).join("") : `<tr><td colspan="${fields.length + 1}"><div class="empty-state">${normalizedQuery ? "Nessun risultato. Prova a modificare la ricerca." : `Nessun ${escapeHtml(definition.singular)} ancora presente. Aggiungine uno per iniziare.`}</div></td></tr>`}</tbody></table></div>
    </div>`;
}

function render() {
  document.querySelectorAll("[data-nav-view]").forEach((link) => {
    const isCurrent = link.dataset.navView === activeView;
    link.classList.toggle("is-active", isCurrent);
    if (isCurrent) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
  if (activeView === "dashboard") {
    content.innerHTML = dashboardMarkup();
    return;
  }
  if (activeView === "reports") {
    content.innerHTML = reportsMarkup();
    return;
  }
  if (activeView === "settings") {
    content.innerHTML = settingsMarkup();
    return;
  }
  const definition = definitions[activeView];
  if (!definition) {
    showNotice("La sezione richiesta non è disponibile.", true);
    content.replaceChildren();
    return;
  }
  content.innerHTML = `<div class="page-heading"><div><p class="eyebrow">Velvet · Gestionale</p><h1>${escapeHtml(definition.label)}</h1><p class="page-description">${escapeHtml(definition.description)}</p></div><div class="heading-actions"><button class="management-button primary" type="button" data-action="new" data-section="${escapeHtml(activeView)}">＋ Nuovo ${escapeHtml(definition.singular)}</button></div></div>${tableMarkup(activeView)}`;
}

function openRecordDialog(section, record = null) {
  const definition = definitions[section];
  if (!definition) return;
  editingSection = section;
  editingId = record ? record.id : null;
  document.querySelector("#record-dialog-title").textContent = `${record ? "Modifica" : "Nuovo"} ${definition.singular}`;
  fieldsContainer.innerHTML = definition.fields.map((field) => {
    const value = record ? record[field.key] ?? "" : field.type === "date" && field.key === "date" ? dateOffset(0) : "";
    const required = field.required ? " required" : "";
    const min = field.min ? ` min="${escapeHtml(field.min)}"` : "";
    const step = field.step ? ` step="${escapeHtml(field.step)}"` : "";
    const wide = field.type === "textarea" ? " is-wide" : "";
    let input;
    if (field.type === "select") {
      input = `<select name="${escapeHtml(field.key)}"${required}><option value="">Seleziona…</option>${field.options.map((option) => `<option value="${escapeHtml(option)}"${value === option ? " selected" : ""}>${escapeHtml(option)}</option>`).join("")}</select>`;
    } else if (field.type === "textarea") {
      input = `<textarea name="${escapeHtml(field.key)}" placeholder="${escapeHtml(field.label)}">${escapeHtml(value)}</textarea>`;
    } else {
      input = `<input name="${escapeHtml(field.key)}" type="${escapeHtml(field.type || "text")}" value="${escapeHtml(value)}"${required}${min}${step}>`;
    }
    return `<label class="record-field${wide}">${escapeHtml(field.label)}${input}</label>`;
  }).join("");
  dialog.showModal();
  fieldsContainer.querySelector("input, select, textarea")?.focus();
}

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportCsv(section) {
  const definition = definitions[section];
  const quoteCsv = (value) => {
    const safeValue = String(value ?? "").replace(/^[\s]*([=+\-@])/, "'$1");
    return `"${safeValue.replace(/"/g, '""')}"`;
  };
  const rows = [definition.fields.map((field) => field.label).join(";")];
  data[section].forEach((record) => rows.push(definition.fields.map((field) => quoteCsv(record[field.key])).join(";")));
  downloadFile(`velvet-${section}-${dateOffset(0)}.csv`, `\uFEFF${rows.join("\r\n")}`, "text/csv;charset=utf-8");
}

function exportAll() {
  downloadFile(`velvet-archivio-${dateOffset(0)}.json`, JSON.stringify(data, null, 2), "application/json;charset=utf-8");
}

async function importAll(file) {
  try {
    const parsed = JSON.parse(await file.text());
    const imported = {};
    for (const key of Object.keys(definitions)) {
      if (!Array.isArray(parsed[key])) throw new Error(`Sezione "${definitions[key].label}" mancante o non valida.`);
      if (parsed[key].some((record) => !record || typeof record !== "object" || typeof record.id !== "string")) {
        throw new Error(`Una o più schede nella sezione "${definitions[key].label}" non sono valide.`);
      }
      imported[key] = parsed[key];
    }
    data = imported;
    const saved = saveData();
    query = "";
    searchInput.value = "";
    render();
    if (saved) showNotice("Archivio importato correttamente.");
  } catch (error) {
    showNotice(`Importazione non riuscita: ${error.message}`, true);
  } finally {
    importFile.value = "";
  }
}

function handleAction(button) {
  const action = button.dataset.action;
  if (action === "new") {
    openRecordDialog(activeView);
    return;
  }
  if (action === "edit") {
    const record = data[activeView].find((item) => item.id === button.dataset.id);
    if (record) openRecordDialog(activeView, record);
    return;
  }
  if (action === "delete") {
    const record = data[activeView].find((item) => item.id === button.dataset.id);
    if (record && window.confirm(`Vuoi eliminare la scheda "${record.name || record.title || record.number || record.description || record.client || "selezionata"}"?`)) {
      data[activeView] = data[activeView].filter((item) => item.id !== button.dataset.id);
      saveData();
      render();
    }
    return;
  }
  if (action === "export") exportCsv(activeView);
  if (action === "export-all") exportAll();
  if (action === "import") importFile.click();
  if (action === "reset" && window.confirm("Eliminare le modifiche locali e ripristinare tutti i dati demo?")) {
    data = cloneInitialData();
    saveData();
    render();
  }
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action], [data-dialog-close], [data-sidebar-toggle], [data-sidebar-backdrop]");
  if (!target) return;
  if (target.hasAttribute("data-action")) {
    handleAction(target);
    return;
  }
  if (target.hasAttribute("data-dialog-close")) {
    dialog.close();
    return;
  }
  if (target.hasAttribute("data-sidebar-toggle") || target.hasAttribute("data-sidebar-backdrop")) {
    const isMobile = window.innerWidth <= 760;
    const layout = document.querySelector(".management-layout");
    if (isMobile) {
      const isOpen = layout.classList.toggle("is-menu-open");
      document.querySelector("[data-sidebar-backdrop]").hidden = !isOpen;
      target.setAttribute("aria-expanded", String(isOpen));
    } else {
      const isCollapsed = layout.classList.toggle("is-collapsed");
      target.setAttribute("aria-expanded", String(!isCollapsed));
    }
  }
});

searchInput.addEventListener("input", () => {
  query = searchInput.value;
  if (definitions[activeView]) render();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!editingSection) return;
  const values = Object.fromEntries(new FormData(form).entries());
  for (const field of definitions[editingSection].fields) {
    if (field.type === "number" && values[field.key] !== "") values[field.key] = Number(values[field.key]);
  }
  if (editingId) {
    data[editingSection] = data[editingSection].map((record) => record.id === editingId ? { ...record, ...values } : record);
  } else {
    data[editingSection].unshift({ id: makeId(), ...values });
  }
  saveData();
  dialog.close();
  render();
});

importFile.addEventListener("change", () => {
  if (importFile.files && importFile.files[0]) importAll(importFile.files[0]);
});

dialog.addEventListener("close", () => {
  editingId = null;
  editingSection = null;
});

render();
if (new URLSearchParams(window.location.search).get("nuovo") === "1" && definitions[activeView]) {
  openRecordDialog(activeView);
}
