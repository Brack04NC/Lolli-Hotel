# Ricezione dei preventivi

Le quattro anteprime tematiche inviano dal browser a FormSubmit, con il destinatario di collaudo `doppian2026@gmail.com`. La demo Versione di partenza usa Resend lato server con lo stesso destinatario. In entrambe compare un avviso per usare esclusivamente dati fittizi.

Le cinque build per il dominio ufficiale usano FormSubmit. In assenza di configurazione conservano il destinatario e gli avvisi di prova. Per il lancio, impostare `FORM_SUBMIT_TO` nell’ambiente **di compilazione** con una singola casella approvata dall’hotel, rigenerare il tema e verificare l’attivazione e il recapito nella casella. Con FormSubmit l’indirizzo configurato è pubblico nell’azione del modulo. L’avviso accanto ai campi, la privacy e il messaggio di conferma seguono la configurazione effettiva. La conferma attesta l’accettazione da parte del servizio.

Le istruzioni Resend qui sotto si applicano alla demo e al collaudo del relativo endpoint.

Il modulo invia JSON alla risorsa dello stesso sito `/api/enquiry`. Il server valida i dati e consegna il messaggio all’API email di Resend. Il browser riceve HTTP 202 e `accepted: true` solo quando Resend restituisce un identificativo di invio. La conferma attesta la presa in carico del servizio. La consegna in casella può essere verificata nel pannello del provider.

La configurazione reale del mittente e del destinatario richiede i dati dell’hotel. Il solo endpoint Resend richiede le credenziali server per consegnare un messaggio. Il collaudo usa un ricevitore HTTP locale con il destinatario `sink@example.test` e nessun inoltro email alla reception.

## Variabili del server

| Variabile | Valore da configurare |
| --- | --- |
| `ENQUIRY_API_KEY` | Chiave API Resend con autorizzazione di invio dal dominio verificato. |
| `ENQUIRY_FROM` | Mittente autorizzato nel provider, anche in formato `Lolli Palace <preventivi@dominio-verificato.example>`. |
| `ENQUIRY_TO` | Un singolo indirizzo reale scelto dall’hotel per ricevere le richieste. |

Il server imposta il destinatario dalla configurazione e usa l’email dell’ospite come `reply_to`. I tre valori restano sul server. L’API non restituisce chiavi, indirizzi di configurazione o risposte interne del provider al browser.

## Host.it con Apache e PHP

Serve PHP 8.1 o successivo con estensione cURL, accesso HTTPS in uscita a `api.resend.com` e supporto alle regole Apache della build. Il file `server/enquiry.php` viene copiato dalla build di produzione in `api/enquiry.php`. La regola `.htaccess` risolve `/api/enquiry` prima dei redirect di navigazione.

Creare il file `lolli-enquiry-config.php` nella cartella immediatamente sopra la document root del sito, accessibile all’utente PHP. Per una document root `/home/account/httpdocs`, il file sarà `/home/account/lolli-enquiry-config.php`. Esempio con valori segnaposto da sostituire sul server:

```php
<?php
return [
    'ENQUIRY_API_KEY' => 'INSERIRE_LA_CHIAVE_SUL_SERVER',
    'ENQUIRY_FROM' => 'Lolli Palace <preventivi@dominio-verificato.example>',
    'ENQUIRY_TO' => 'destinatario-da-configurare@example.test',
];
```

Il file di configurazione deve stare fuori dalla document root e avere permessi di lettura limitati all’account del servizio. Un percorso diverso può essere indicato nella variabile server `ENQUIRY_CONFIG_FILE`. Le variabili d’ambiente hanno precedenza sul file. Il generatore esclude le credenziali dai pacchetti e dai file pubblici.

## Anteprime Cloudflare Pages

La funzione `functions/api/enquiry.js` usa lo stesso validatore JavaScript del server Node. Pubblicare dalla radice del repository con Wrangler, includendo `functions/` durante il deploy di `dist-pages`. Le variabili del server vanno configurate nell’ambiente Pages pertinente. `ENQUIRY_API_KEY` va salvata come segreto. `ENQUIRY_FROM` e `ENQUIRY_TO` sono variabili della funzione. Il file PHP viene incluso nelle sole build destinate all’hosting PHP.

Dopo un cambiamento delle variabili Pages occorre un nuovo deploy. Per collaudare un’anteprima pubblica usare un destinatario di prova approvato. Le build locali e i test automatici usano il ricevitore isolato senza traffico email esterno.

## Server Node e collaudo locale

Il server `src/serve.mjs` adatta `/api/enquiry` al servizio JavaScript e legge le tre variabili dall’ambiente del processo. Per eseguire il test ripetibile del backend:

```sh
node --test server/enquiry.test.mjs
```

Il test avvia un ricevitore su una porta libera di `127.0.0.1`. Il ricevitore conserva in memoria i messaggi accettati e simula sia errore sia successo. Copre validazione, limite del corpo, origine, configurazione assente, errore del provider, ricezione in quattro lingue e reinvio idempotente.

Il solo collaudo può indicare `ENQUIRY_API_URL=http://127.0.0.1:PORT/emails` insieme a `ENQUIRY_TEST_MODE=1` e a un destinatario che termini con `.test`. Queste impostazioni sono rifiutate per destinazioni HTTP esterne e destinatari reali. Nell’ambiente definitivo lasciare entrambe le variabili assenti per usare l’endpoint HTTPS fisso di Resend.

## Esiti e reinvio

Il servizio accetta nome, email, telefono facoltativo, date, adulti, bambini, messaggio, lingua, presa visione della privacy e un UUID `requestId`. Valida nuovamente tutti i campi, compreso l’arrivo rispetto alla data corrente a Roma. Il messaggio può contenere da 10 a 5.000 caratteri. Il corpo JSON ha un limite di 24 KiB.

Un errore di validazione restituisce HTTP 422 e l’elenco dei campi. Un servizio non configurato restituisce 503. Il rifiuto del provider restituisce 502 e un errore di rete o timeout restituisce 504. Questi esiti consentono al modulo di mantenere i dati e offrire il reinvio.

Il client conserva lo stesso `requestId` per il reinvio dello stesso contenuto. Il server lo combina con l’impronta del messaggio e lo passa come chiave di idempotenza a Resend. Il provider deduplica gli invii con la stessa chiave per 24 ore, compreso il caso in cui abbia già accettato il messaggio e il browser abbia perso la risposta. Una modifica del messaggio genera una nuova chiave. Il backend non registra il contenuto delle richieste nei log applicativi.
