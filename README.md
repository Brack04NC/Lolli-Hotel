# Lolli Palace Hotel

Sito statico in italiano, inglese, francese e russo. Richiede Node.js 22 o successivo.

```sh
npm ci
npm run dev
npm run build
```

`npm run dev` ricompila al salvataggio e ascolta sulla porta 3000. `npm start` compila e serve il sito, con porta impostabile tramite `PORT`. La build in `dist/` comprende le pagine dedicate a camere, ristorante, arrivo e privacy, le 404 localizzate, la sitemap e gli asset. Il controllo incluso segnala HTML malformato, ID duplicati e link interni mancanti.

## Proposte grafiche

`npm run review` avvia il sito di confronto al percorso `/proposte/`. Lo slider permette di passare tra **Riviera Blu**, **Palazzo Liberty**, **Brezza**, **Arrivo dal mare** e la **Versione di partenza**, disponibile alla radice. Il selettore conserva pagina e lingua quando si passa da una proposta all’altra.

La standard e la `v2` di Arrivo dal mare mostrano il form Ericsoft subito dopo il filmato. Ogni proposta usa la propria copertina, palette e animazioni.

| Proposta | Homepage nel confronto | Homepage precedente |
| --- | --- | --- |
| Versione di partenza | `/` | `/proposte/archivio/base/` |
| Riviera Blu | `/proposte/riviera/` | `/proposte/archivio/riviera/` |
| Palazzo Liberty | `/proposte/liberty/` | `/proposte/archivio/liberty/` |
| Brezza | `/proposte/brezza/` | `/proposte/archivio/brezza/` |
| Arrivo dal mare | `/proposte/drone/` | `/proposte/drone/v1/`, `/proposte/drone/v2/`, `/proposte/drone/v3/` e `/proposte/drone/desktop/` |

I percorsi indicati aprono l’italiano. Aggiungi `en/`, `fr/` o `ru/` per aprire un’altra lingua. Gli archivi base, Riviera, Liberty, Brezza e Drone desktop conservano le rispettive home. `/proposte/drone/` è la versione standard con il confronto accessibile dal menu. `/proposte/drone/v1/` conserva la proposta del commit `7cce87f`, `/proposte/drone/v2/` la variante precedente e `/proposte/drone/v3/` la standard del commit `a413c3e`. La standard e le tre versioni numerate includono le pagine interne nelle quattro lingue.

`npm run build:review` genera `dist-review/` con le proposte e la pagina di confronto. L’anteprima è marcata `noindex` e rimane separata da `dist/`, che usa il tema di partenza.

La standard, la `v2` e la `v3` di **Arrivo dal mare** usano la stessa ripresa continua ricavata dagli ultimi secondi del filmato del repository. Le risorse si trovano in `public/themes/drone/`. Il video breve parte una volta senza audio e il comando permette di riprodurlo o metterlo in pausa. La foto di copertina resta visibile con movimento ridotto, risparmio dati o riproduzione automatica bloccata. Il tema Drone standalone genera la versione `v2` senza barra di confronto. La build ordinaria esclude i video Drone.

Le pagine Solarium della standard e della `v2` usano la copertina e le sette foto distinte della [galleria ufficiale del Lolli Palace Hotel](https://www.lollihotel.it/solarium-lolli-hotel-sanremo/).

- `src/content.mjs`, `src/hotel.mjs` e `src/privacy.mjs` contengono i testi localizzati, i dati dell’hotel e l’informativa.
- `src/room-photos.mjs` associa le foto ufficiali alle camere, con testi alternativi in quattro lingue. La facciata in testata proviene dall’[originale del sito ufficiale](https://www.lollihotel.it/wp-content/uploads/2016/07/facciata-lolli-hotel-sanremo.jpg). Le gallerie delle camere provengono dalle schede ufficiali elencate in `src/hotel.mjs`. La mappa usa dati [OpenStreetMap](https://www.openstreetmap.org/copyright).
- Le proposte usano la facciata, le camere e la [foto ufficiale del solarium](https://www.lollihotel.it/wp-content/uploads/2016/05/solarium-inizio.jpg). Le palette e le animazioni risiedono in `public/themes/`.
- `src/assets.mjs` legge le dimensioni intrinseche delle immagini, genera JPG social e icone, produce asset con hash e minifica CSS e JavaScript.
- `src/routes.mjs` mappa i percorsi WordPress verificati alle corrispondenti pagine localizzate. `src/serve.mjs` applica questi redirect, le risposte 404, la compressione, la CSP e la cache immutabile per gli asset con hash.

## Pubblicazione delle anteprime su Cloudflare Pages

La destinazione è l’account DoubleN (`003dc0301b12224687c74d92ffc73d8c`), con il progetto Pages Direct Upload `lolli-hotel` e il ramo di produzione `main`. Le cinque proposte si aprono da <https://lolli-hotel.pages.dev/proposte/>. La build è statica, genera `dist-pages/` con le proposte, aggiunge il file `_headers` di Pages e disabilita l’indicizzazione. Le Pages Functions in `functions/` gestiscono i redirect con parametri di lingua e la ricezione del modulo. Configurare il servizio di invio con le variabili server descritte in [Ricezione dei preventivi](docs/enquiry-service.md). L’MP4 da 5,8 MB mantiene la durata del filmato e la risoluzione di 1440 × 810 per agevolare il trasferimento tramite il proxy.

```sh
npm ci
npm run build:pages
CLOUDFLARE_ACCOUNT_ID=003dc0301b12224687c74d92ffc73d8c \
  npx wrangler@4.172.1 pages deploy dist-pages --project-name lolli-hotel --branch main
```

Il deploy richiede un’identità Wrangler autorizzata per **Cloudflare Pages: Edit** su DoubleN. In CI, configura `CLOUDFLARE_API_TOKEN` come secret dell’ambiente. Prima del primo deploy verifica sull’account il nome, il ramo e l’eventuale progetto già presente. Per ricontrollare il risultato, apri `/proposte/` sull’URL indicato dal deploy e verifica la home di ciascuna proposta, il selettore lingua e il video. La build per Host.it comprende i redirect Apache dai vecchi percorsi WordPress.

## Disponibilità e contatti

Il widget Ericsoft passa date, lingua e numero di adulti da uno a cinque. Per gruppi, bambini o più camere rimanda alla ricerca completa. Le categorie si scelgono su Ericsoft. Per il ristorante si può chiamare direttamente la struttura. Il sito rende visibili i contatti e collega le recensioni su Google Maps.

La prova dell’8 dicembre 2026 per una camera e due adulti dal 28 al 29 dicembre ha mostrato le stesse tre offerte in tutte e quattro le lingue. La prova si è fermata ai risultati di ricerca.

## Prima della pubblicazione

Verificare con la struttura i dati commerciali che richiedono conferma, tra cui prezzi da pubblicare, configurazioni dei letti, check-in e check-out, condizioni per gli animali e orari stagionali. L’informativa inclusa descrive il sito statico e i servizi collegati. La struttura deve confermare fornitore di hosting, conservazione dei registri, trattamento tramite Ericsoft e l’eventuale contatto DPO.

## Build per il dominio ufficiale

Per generare il solo tema scelto, con le pagine alle radici delle quattro lingue:

```sh
npm run build -- --theme=liberty
```

I temi disponibili sono `base`, `riviera`, `liberty`, `brezza` e `drone`. La versione di partenza si trova in `dist/`. Gli altri temi vengono generati in `dist-themes/<tema>/`. Ogni build comprende 37 pagine per lingua, inclusa la conferma della richiesta. `sitemap.xml` elenca 104 URL canonici su `www.lollihotel.it`, con i riferimenti alle traduzioni e `x-default` in italiano. Le tre pagine per gli ospiti, le sette offerte storiche e la conferma della richiesta sono disponibili con `noindex` e sono escluse dalla sitemap.

Pubblicare i file del tema scelto nella document root del dominio ufficiale. Su Apache 2.4, la build include un file nascosto `.htaccess` con i redirect 301 dai percorsi WordPress e le 404 localizzate. Le regole preservano la lingua richiesta e i parametri di campagna. Verificare che siano attivi `mod_rewrite` e `AllowOverride FileInfo Indexes` e collaudare la configurazione sul piano Host.it prima del passaggio. Configurare anche CSP e cache secondo le impostazioni del nuovo hosting.

Dopo il cambio dominio, verificare che `robots.txt` dichiari la nuova `sitemap.xml`, controllare canonical e redirect su HTTPS e inviare la sitemap dalla proprietà autorizzata in Search Console.

## Richieste preventivo

La pagina Contatti contiene un modulo indipendente da WordPress in tutte le lingue e in tutti i temi. La conferma si apre dopo l’accettazione del servizio. Telefono, email, WhatsApp e ricerca Ericsoft sono disponibili nella stessa pagina. Configurazione del mittente, del destinatario e della chiave lato server in [Ricezione dei preventivi](docs/enquiry-service.md).

Per il test del backend con ricevitore isolato:

```sh
node --test server/enquiry.test.mjs
```

Per costruire tutte le varianti e il confronto:

```sh
npm run build
npm run build -- --theme=riviera
npm run build -- --theme=liberty
npm run build -- --theme=brezza
npm run build -- --theme=drone
npm run build:pages
npm run build:review
```
