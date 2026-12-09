# Collaudo dei cinque siti ufficiali

Verifica del 9 dicembre 2026 sulle modifiche al percorso preventivi, nell’ambiente Cloud del progetto Lolli-Hotel.

## Pagine e build

Ogni tema comprende 36 pagine in ciascuna delle quattro lingue, incluse le nuove conferme. Ogni build di produzione contiene 144 pagine e quattro documenti di errore. Il confronto comprende 720 pagine, quattro documenti di errore e l’indice delle proposte.

| Lingua | Nuova pagina di conferma |
| --- | --- |
| Italiano | `/contatti/richiesta-inviata/` |
| Inglese | `/en/contact/request-sent/` |
| Francese | `/fr/contact/demande-envoyee/` |
| Russo | `/ru/kontakty/zapros-otpravlen/` |

Nelle anteprime le conferme e Contatti usano il prefisso della proposta. La navigazione di produzione usa i percorsi alla radice del dominio. Tutte le conferme dichiarano `noindex` e sono escluse dalla sitemap. Ogni sitemap di produzione contiene 100 URL canonici su `https://www.lollihotel.it`, con le traduzioni reciproche. Le anteprime hanno `noindex, nofollow`, il blocco in robots.txt e la protezione HTTP anche nelle risposte delle Pages Functions.

## Esito delle prove

| Verifica | Esito |
| --- | --- |
| Compilazione dei cinque temi, build review e Pages | Superata. Validazione HTML, risorse, ID e link interni inclusa nella build. |
| Contatti, conferma e selettori in 20 combinazioni tema/lingua | Superata in produzione e nel confronto. Conferma mantenuta al cambio lingua e tema. |
| Browser a 320 e 1440 pixel | 80 scenari superati, cinque temi × quattro lingue × due build × due larghezze. |
| Validazione nel browser | Campi vuoti e date incoerenti impediscono l’invio. |
| Invio, errore e reinvio | 80 errori simulati dal servizio, dati conservati e successivi 80 messaggi accettati nel ricevitore isolato. Conferma mostrata nella lingua corretta. |
| Doppio invio e ricevuta | Test backend di reinvio idempotente superato. Conferma soltanto con accettazione e identificativo del provider. |
| Backend non configurato | HTTP 503. Il modulo conserva i dati e permette il reinvio. |
| WordPress indisponibile | Risorse servite localmente, nessuna richiesta browser esterna negli 80 scenari. Scansione delle build senza link o risorse operative WordPress. |
| Apache 2.4.71 e PHP 8.4.27 | Endpoint reale, validazione, errore e ricezione di prova in quattro lingue superati. |
| Redirect storici | 793 combinazioni per tema superate, comprese lingua, slash e parametri di campagna. |
| URL dei due allegati originali | Su 217 indirizzi, 140 portano alla pagina equivalente nella lingua attesa e 77 restituiscono 404 per indirizzi ritirati o malformati. |
| Vecchio ristorante con `?lang=fr` | HTTP 301 verso `/fr/restaurant/`, poi HTTP 200 e contenuto francese. |
| WooCommerce, pagina di prova, archivi WordPress | Esclusi dalle build, con 404 sui vecchi percorsi. |
| Cloudflare Workers locale | Compilazione riuscita. Venti pagine Contatti identiche alla build con noindex, redirect francese e risposta 503 del servizio non configurato verificati nel runtime. |

I test hanno usato esclusivamente destinatari sotto il dominio riservato `.test` e ricevitori HTTP su localhost. La prova verifica il passaggio completo dal modulo al servizio di ricezione e alla conferma. La consegna a una casella reale e le autenticazioni del dominio mittente richiedono la configurazione definitiva del provider.

Il collaudo browser usa Chromium. Restano da verificare sul piano Host.it effettivo le impostazioni Apache/PHP, l’uscita HTTPS al servizio di invio, il mittente verificato e il recapito del messaggio nella casella scelta dall’hotel.

## Dipendenze rimosse

Rimossi i quattro collegamenti al modulo WordPress dalle pagine Contatti e i collegamenti al menù ospitato sul vecchio sito. Menù, gallerie, guide QR, istruzioni della cassaforte, footer e navigazione usano contenuti nativi e risorse del nuovo sito. La scansione non ha individuato PDF operativi da trasferire. I campi source e i commenti nei sorgenti conservano la provenienza editoriale delle fotografie e dei testi.

Le regole storiche conservano i reindirizzamenti in entrata. Le Pages Functions applicano la selezione della lingua dai parametri prima della risposta, evitando la perdita di lingua delle vecchie regole statiche.

## Configurazione da completare

Il servizio email scelto è Resend. Configurare lato server `ENQUIRY_API_KEY`, `ENQUIRY_FROM` e `ENQUIRY_TO`. Per Host.it la configurazione PHP risiede fuori dalla document root. Per Cloudflare le credenziali sono impostazioni server delle Functions. I pacchetti contengono le istruzioni e il codice dell’endpoint.

La configurazione del provider e le istruzioni operative sono in [enquiry-service.md](enquiry-service.md).
