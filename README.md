# Lolli Palace Hotel

Sito statico in italiano, inglese, francese e russo. Richiede Node.js 22 o successivo.

```sh
npm run dev
npm run build
```

Il server di sviluppo ricompila i file al salvataggio e ascolta sulla porta 3000. La build genera `dist/`, con le quattro home, i metadati localizzati, la sitemap e gli asset. `npm start` compila e serve la stessa build. La porta si può impostare con `PORT`.

- `src/content.mjs` contiene i testi delle quattro lingue.
- `src/build.mjs` genera le pagine e i metadati.
- `public/images/` contiene le fotografie del sito ufficiale, ritagliate e ottimizzate in WebP.
- Le richieste informazioni aprono il programma di posta o il telefono. La selezione di date e ospiti avviene su Ericsoft.

## Fonti delle fotografie

| Asset | Originale su lollihotel.it |
| --- | --- |
| `hero-*.webp` | [Solarium](https://www.lollihotel.it/wp-content/uploads/2016/05/solarium-inizio.jpg) |
| `hotel.webp` | [Facciata](https://www.lollihotel.it/wp-content/uploads/2016/07/lolli-hotel-sanremo-facciata-esterni-passeggiata-3.jpg) |
| `dining.webp` | [Ristorante Liberty](https://www.lollihotel.it/wp-content/uploads/2016/04/sala-spazi-ristorante-liberti-lolli-hotel-sanremo-1.jpg) |
| `location.webp` | [Passeggiata Imperatrice](https://www.lollihotel.it/wp-content/uploads/2016/07/lolli-hotel-sanremo-facciata-esterni-passeggiata-2.jpg) |
| `room-front*.webp` | [Superior vista mare frontale](https://www.lollihotel.it/wp-content/uploads/2026/04/Lolly-131-scaled.jpg) |
| `room-partial.webp` | [Superior vista mare parziale](https://www.lollihotel.it/wp-content/uploads/2026/04/Lolly-120-scaled.jpg) |
| `room-side.webp` | [Vista mare laterale](https://www.lollihotel.it/wp-content/uploads/2026/04/Lolly-70-scaled.jpg) |
| `room-economy.webp` | [Economy](https://www.lollihotel.it/wp-content/uploads/2026/04/ECO-Lolly-2-scaled.jpg) |
| `room-family.webp` | [Suite Familiare Chiesa Russa](https://www.lollihotel.it/wp-content/uploads/2021/04/room_full_139579_25_28_394106311df18f75d11b3df28670f29c.jpg) |

## Verifica Ericsoft

L’8 dicembre 2026 le quattro lingue hanno mostrato le stesse tre offerte per il soggiorno del 28–29 dicembre 2026, una camera e due adulti. Le interfacce francese e russa mostrano ancora alcune stringhe in altre lingue. La prova si è fermata ai risultati di ricerca.

## Design e movimento

DoubleN Graphic Design & Social Studio ha guidato la composizione editoriale. DoubleN Project Manager ha coordinato implementazione e verifica. La testata affianca testo e fotografia su desktop e dà priorità alla disponibilità su mobile. La galleria usa le foto ufficiali delle cinque tipologie di camera.

| Interazione | Movimento | Con movimento ridotto |
| --- | --- | --- |
| Apertura della testata | Ingresso del titolo e lieve assestamento della foto | Testo e foto visibili direttamente |
| Sezioni | Ingresso una sola volta al primo passaggio in vista | Contenuto statico |
| Galleria | Apertura del dialogo e transizione breve al cambio foto | Dialogo e cambio foto immediati |

La galleria supporta pulsanti, frecce da tastiera ed Escape e restituisce il focus al controllo di apertura. Foto, testi e link Ericsoft sono accessibili anche con JavaScript disattivato. La build è pronta per revisione dopo i controlli in Chromium delle quattro lingue da 320 a 1440 px.

## Prima della pubblicazione

Verificare con la reception i dati delle camere e dei servizi, quindi aggiungere i dati societari e l’informativa approvati.

Definire i redirect dalle pagine del sito attuale dopo aver verificato le destinazioni per lingua. I due audit forniti sono la fonte per i testi e per il collegamento al motore di prenotazione.
