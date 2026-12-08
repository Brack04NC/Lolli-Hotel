# Lolli Palace Hotel

Sito statico in italiano, inglese, francese e russo. Richiede Node.js 22 o successivo.

```sh
npm ci
npm run dev
npm run build
```

`npm run dev` ricompila al salvataggio e ascolta sulla porta 3000. `npm start` compila e serve il sito, con porta impostabile tramite `PORT`. La build in `dist/` comprende le pagine dedicate a camere, ristorante, arrivo e privacy, le 404 localizzate, la sitemap e gli asset. Il controllo incluso segnala HTML malformato, ID duplicati e link interni mancanti.

## Proposte grafiche

`npm run review` avvia il sito di confronto. Apri il percorso `/proposte/` e usa la barra in cima per confrontare la stessa pagina tra **Riviera Blu**, **Palazzo Liberty** e **Brezza**. Ogni proposta conserva le quattro lingue, la galleria e il collegamento a Ericsoft.

`npm run build:review` genera `dist-review/` con le proposte e la pagina di confronto. L’anteprima è marcata `noindex` e rimane separata da `dist/`, che usa il tema di partenza.

- `src/content.mjs`, `src/hotel.mjs` e `src/privacy.mjs` contengono i testi localizzati, i dati dell’hotel e l’informativa.
- `src/room-photos.mjs` associa le foto ufficiali alle camere, con testi alternativi in quattro lingue. La facciata in testata proviene dall’[originale del sito ufficiale](https://www.lollihotel.it/wp-content/uploads/2016/07/facciata-lolli-hotel-sanremo.jpg). Le gallerie delle camere provengono dalle schede ufficiali elencate in `src/hotel.mjs`. La mappa usa dati [OpenStreetMap](https://www.openstreetmap.org/copyright).
- Le proposte usano la facciata, le camere e la [foto ufficiale del solarium](https://www.lollihotel.it/wp-content/uploads/2016/05/solarium-inizio.jpg). Le palette e le animazioni risiedono in `public/themes/`.
- `src/assets.mjs` legge le dimensioni intrinseche delle immagini, genera JPG social e icone, produce asset con hash e minifica CSS e JavaScript.
- `src/routes.mjs` mappa i percorsi WordPress verificati alle corrispondenti pagine localizzate. `src/serve.mjs` applica questi redirect, le risposte 404, la compressione, la CSP e la cache immutabile per gli asset con hash.

## Disponibilità e contatti

Il widget Ericsoft passa date, lingua e numero di adulti da uno a cinque. Per gruppi, bambini o più camere rimanda alla ricerca completa. Le categorie si scelgono su Ericsoft. Per il ristorante si può chiamare direttamente la struttura. Il sito rende visibili i contatti e collega le recensioni su Google Maps.

La prova dell’8 dicembre 2026 per una camera e due adulti dal 28 al 29 dicembre ha mostrato le stesse tre offerte in tutte e quattro le lingue. La prova si è fermata ai risultati di ricerca.

## Prima della pubblicazione

Verificare con la struttura i dati commerciali che richiedono conferma, tra cui prezzi da pubblicare, configurazioni dei letti, check-in e check-out, condizioni per gli animali e orari stagionali. L’informativa inclusa descrive il sito statico e i servizi collegati. La struttura deve confermare fornitore di hosting, conservazione dei registri, trattamento tramite Ericsoft e l’eventuale contatto DPO.

Per usare un hosting statico, riprodurre le regole di redirect, CSP, cache e 404 del server Node. Aggiornare `lastModified` in `src/build.mjs` quando cambia il contenuto indicizzato.
