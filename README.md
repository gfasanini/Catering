# Velvet Catering Bar

Sito vetrina statico composto da pagine separate:

- `index.html` - Home e carosello
- `servizi.html` - Formule e servizi
- `chi-siamo.html` - Storia del team
- `eventi.html` - Occasioni e galleria
- `contatti.html` - Recapiti e modulo di primo contatto

Le pagine condividono `css/style.css` e `js/main.js` per mantenere coerenti grafica, menu e interazioni. Il modulo Contatti mostra i campi e la finestra modale; l'invio va collegato a un indirizzo email reale o a un backend prima della pubblicazione.

## Gestionale demo

Il sito pubblico rimane statico nella root del progetto. Login, controller PHP e risorse del gestionale sono raccolti nella cartella `gestionale/`, separata dagli asset e dalle pagine vetrina.

La pagina di accesso è `gestionale/login.html`; ogni sezione ha un proprio controller PHP. La struttura HTML condivisa è in `gestionale/templates/gestionale.html`, gli stili e gli script del gestionale sono in `gestionale/css/` e `gestionale/js/`, mentre autenticazione e rendering sono in `gestionale/includes/`:

- `gestionale/gestionale.php` - Panoramica
- `gestionale/clienti.php`, `gestionale/fornitori.php`, `gestionale/dipendenti.php` - Anagrafica
- `gestionale/eventi.php`, `gestionale/contratti.php`, `gestionale/preventivi.php` - Eventi e commerciale
- `gestionale/prodotti.php`, `gestionale/magazzino.php`, `gestionale/ordini_fornitori.php`, `gestionale/attrezzature.php` - Prodotti e logistica
- `gestionale/fatturazione.php`, `gestionale/pagamenti.php`, `gestionale/spese.php`, `gestionale/contabilita.php` - Amministrazione
- `gestionale/agenda.php`, `gestionale/attivita.php`, `gestionale/report.php`, `gestionale/impostazioni.php` - Organizzazione e report

`gestionale/includes/mock_database.php` simula l'account demo e andrà sostituito con una query PDO parametrizzata e un database reale.

Il gestionale include anagrafiche, eventi, preventivi, contratti, catalogo, magazzino, ordini, fatture, pagamenti, spese, contabilità, agenda, attività e report. Fino alla configurazione del database, le schede vengono salvate in `localStorage` del browser corrente: non sono condivise, non sono un backup e non sono adatte a dati reali o riservati. Esporta una copia JSON dalla sezione Impostazioni prima di azzerare i dati.

L'accesso amministrativo usa il nome utente `gabriele.fasanini` e la variabile d'ambiente `VELVET_ADMIN_PASSWORD`; la password non è salvata nel codice. Imposta la variabile nell'ambiente del processo PHP prima di avviare il server. Da PowerShell:

```powershell
$env:VELVET_ADMIN_PASSWORD = Read-Host "Password amministratore"
php -S localhost:8000
```

Il valore configurato deve corrispondere alla password scelta per l'account. Non usare il gestionale demo per archiviare dati personali o contabili: prima della pubblicazione aggiungi database, autorizzazioni per ruolo, backup, protezione dai tentativi ripetuti e un flusso di fatturazione conforme.

Poi apri `http://localhost:8000` per il sito vetrina oppure `http://localhost:8000/gestionale/login.html` per il gestionale. Non usare un server statico come Live Server per l'area riservata: non esegue PHP e può scaricare i file `.php`. Credenziali demo: `demo@velvet.it` / `VelvetDemo2026!`. Non pubblicare questa autenticazione: l'account e l'archivio sono fittizi, e mancano database, recupero password e protezione dai tentativi ripetuti.

### Container locale con Rancher Desktop

Il `Dockerfile` crea l'immagine `catering-gestionale:local` usando l'intero progetto; `.dockerignore` esclude `.git` e file `.env`. La password viene passata solo all'avvio e non è incorporata nell'immagine.

Da PowerShell, con Rancher Desktop avviato e il motore Docker/Moby selezionato:

```powershell
Set-Location 'C:\Users\g.fasanini\Documents\Personali\Catering'
$securePassword = Read-Host "Password gestionale" -AsSecureString
$env:VELVET_ADMIN_PASSWORD = [System.Net.NetworkCredential]::new("", $securePassword).Password
docker compose up --build -d
docker compose ps
```

Compose costruisce l'immagine e avvia il container `catering-gestionale`, accessibile solo dal PC su `http://127.0.0.1:8000` (sito) e `http://127.0.0.1:8000/gestionale/login.html` (gestionale). Per fermare e rimuovere il container senza eliminare l'immagine: `docker compose down`. Dopo modifiche al codice, ricostruisci con `docker compose up --build -d`.

## Font

Il CSS carica Recoleta da `fonts/Recoleta-Regular.woff2`; aggiungi qui una copia web autorizzata del font. Finché il file non è presente, viene usato un serif di sistema.
