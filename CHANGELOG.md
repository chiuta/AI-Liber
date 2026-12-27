# Jurnal de modificări

## 2.5.3 — 2026-12-27

- Repară: id-uri de model duplicate (cheie furnizor|id); anularea și schimbarea modelului opresc cererile
- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 2.5.2 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 2.5.1 — 2026-12-26

- Nucleul AI comun (fff-ai) este acum scris direct în ES2017 și înlocuiește varianta coborâtă automat care era în pagină. Răspunsul curge la fel, bucată cu bucată, iar anularea și erorile se tratează identic.
- Hash de integritate corectat pe eticheta `<html>`.

## 2.5.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.

## 2.4.6 — 2026-12-13

- SEO: canonical către domeniul propriu, Open Graph/Twitter, JSON-LD WebApplication, robots.txt, sitemap.xml; PromptVault/TranslateHub/VoiceAtelier: hreflang și JSON-LD aliniate la domeniul real.

## 2.4.4 — 2026-11-20

- KaTeX actualizat de la 0.16.9 la 0.16.47: noile fișiere (`katex.min.js`, `katex.min.css`, cele 20 de fonturi `woff2` și `LICENSE`) sunt în `vendor/katex@0.16.47/`, iar căile și sumele de control SRI din `index.html`, lista de precache din `sw.js` și rândurile din `NOTICE.md` (SHA-256) au fost puse în pas. Motiv: `npm audit` raportează pentru 0.16.9 șase avize (cinci moderate, unul scăzut: GHSA-3wc5-fcw2-2329, GHSA-f98w-7cxr-ff2h, GHSA-cvr6-37gx-v8wc, GHSA-cg87-wmx4-v546, GHSA-64fm-8hw2-v72w, GHSA-238p-pmpm-9mq7); pentru 0.16.47 rămâne doar unul scăzut (GHSA-238p-pmpm-9mq7, remediat abia în 0.18.2, care nu e adoptat). Opțiunea `trust` a KaTeX nu este activată în aplicație.
- Verificat: fișierele 0.16.9 din depozit erau identice cu cele din pachetul oficial, iar cele noi provin din pachetul npm 0.16.47 (integritate verificată față de registru). Pe 42 de formule randate în Chrome cu ambele versiuni, 28 ies identice la nivel de pixel, iar 14 diferă cu sub-pixeli sau cel mult 5 px în înălțime, fără diferențe vizibile la inspecție. În pagina servită prin http, `loadKaTeX()` încarcă 0.16.47 cu SRI acceptat, formulele se randează, fonturile se încarcă din `vendor/`, o formulă greșită dă `katex-error` fără excepție, iar `\href{javascript:…}` nu produce legătură; captura paginii e identică la pixel cu cea de pe 0.16.9. Cele 5 teste ale aplicației trec.
- Neverificat: exploatabilitatea avizelor în această aplicație (cu sarcinile de probă încercate nu s-a reprodus nicio blocare pe 0.16.9: ambele versiuni se opresc cu „Too many expansions”), rularea pe browsere vechi reale (Chrome 55, Firefox 52, Safari 10.1) și pe dispozitive reale.

## 2.4.3 — 2026-11-19

- Cu stocarea blocată în browser (cookie-uri și date de site interzise, WebView fără stocare), aplicația pornește acum fără eroare: kitul 1.8.1 pune în loc o stocare în memorie, valabilă până la închiderea paginii (verificat pe pagina încărcată cu `localStorage` care aruncă `SecurityError`: același conținut ca în modul normal, fără erori)

## 2.4.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.4.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.4.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.3.13 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.3.6 — 2026-11-03

Etapa 9: versiunea API Anthropic (anthropic-version 2026-10-21, verificată în documentația oficială la 2026-11-03) și modelele vin dintr-un singur loc, nucleul AI comun (FFF.ai); temperature/top_p/top_k nu se mai trimit niciodată (eliminate în 2026-10-21); modele retrase înlocuite.

## 2.3.5 — 2026-11-03

Nucleu AI comun (FFF.ai): transportul către Anthropic, OpenAI-compatibil și Google trece prin același modul (cerere, SSE, anulare, erori), cu cheile din seiful aplicației; interfața, limbile și textele de eroare rămân ale aplicației.

## 2.3.4 — 2026-11-03

Accesibilitate: meniul „Trimite către…” / „Primește…” stă într-un reper ARIA (regula axe «region»); secțiunea seifului folosește h2. Cod comun din hub.

## 2.3.3 — 2026-11-03

Seif comun de chei API (plic keys/vault): cheile se pot importa din VaultCrypt prin fișier, clipboard, cod QR sau altă filă (nu prin link); parola se cere la import, cheile nu se scriu în clar în localStorage. Cod comun din hub: tools/fff-envelope.js și tools/fff-seif.js (injectat).

## 2.3.1 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.3.1 — 2026-11-02

Actualizare surse (2 noiembrie 2026), doar date; logica nu s-a modificat.

- Modele cu cheie API: `claude-sonnet-4-20250514` (retras 15 iun. 2026) -> `claude-sonnet-5-5`; `claude-opus-4-6` -> `claude-opus-5-5`; `o1-mini` (retras) -> `gpt-5.6-sol`; `gemini-2.0-flash` (închis 1 iun. 2026) -> `gemini-3.6-flash`; `gemini-1.5-pro` -> `gemini-3.8-flash`; Groq: `llama-3.3-70b-versatile` (închis 16 aug. 2026) -> `openai/gpt-oss-120b`, `mixtral-8x7b-32768` (închis din 2025) -> `qwen/qwen3.8-27b`; Perplexity: `llama-3.1-sonar-large-128k-online` -> `sonar-pro`.
- Ghidul DuckDuckGo: lista modelelor gratuite verificată la 2.11.2026 în pagina de ajutor DuckDuckGo (ID-urile API hardcodate pentru DuckDuckGo nu au putut fi verificate și nu s-au schimbat).
- Director de instrumente: Tome eliminat (produs închis la 30 apr. 2025); Ollama -> ollama.com; ChatGPT gratuit = modelul GPT Luna; Meta AI = Muse Spark; Playground = 10 imagini la 3 ore (domeniul playground.com). Texte actualizate în toate cele 8 limbi.
- Nota «verificat parțial» din director și secțiunea «Surse verificate» din README-uri (8 limbi) au primit data 2.11.2026.

## 2.3.0 — 2026-11-01

- Corectat: adaptorul «Trimite la…» nu mai aruncă eroare când kitul FFF lipsește (gardian pe fiecare bloc; găsit de testul «fără kit» din CI).

Nou: «Trimite la…» (fff-kit, modulul FFF.bridge) — după orice export de fișier (GPX, ICS, CSV, Markdown) apare butonul «Trimite la…» către aplicațiile compatibile, iar importul de fișiere al aplicației primește plicuri .fff.json trimise de ele, cu confirmare înainte de import. Fără rețea, fără telemetrie.

## 2.2.1 — 2026-10-31

Doar interfață (accesibilitate pe telefon, 360×740): casetele de bifare mai mici de 24 px → 24 px (WCAG 2.5.8). Fără alte schimbări de comportament.

## 2.2.0 — 2026-10-27

### Adăugat
- **Traduceri pentru componenta de protecție cu parolă** (cardul și dialogurile de creare/deblocare/confirmare, inclusiv avertismentul „neauditat”) în **fr, it, es, pt, de, hu** — traduceri automate, neverificate de vorbitori nativi. Până acum aceste limbi cădeau pe engleză. Doar textele din `KeyVault UI`; **logica criptografică nu s-a modificat** (nucleul `KeyVault 1.0.0` este identic octet cu octet).
- Test nou: `tests/keyvault-i18n.test.mjs` (fără chei netraduse, avertismentul numește AES-256-GCM și iterațiile, textul diferă de engleză, 0 cereri de rețea).
- `sizeBytes`/`sha256` din `app.json` și `fff-info` regenerate cu uneltele fff-kit (`fixcsp`, `info`, `check --lax`).

### Neimplementat
- README-urile în fr/it/es/pt/de/hu au doar versiunea actualizată.
- Fără audit extern al componentei: rămâne marcată „neauditată”.

## 2.1.0 — 2026-10-27

Recenzie 2026-10-27.

### Adăugat
- Criptare opțională cu parolă a cheilor API (WebCrypto AES-256-GCM + PBKDF2-SHA256, 600 000 de iterații, sare aleatoare), în fereastra „Chei API”. Implicit oprită; migrare opțională în ambele sensuri, fără pierderea cheilor existente. Componentă neauditată de un terț (avertisment în aplicație și în README).
- Notă „Vezi și Nexus fără frontiere” în fereastra „Chei API” și secțiune în README despre diferența dintre AI Liber și Nexus.
- Teste noi: `tests/keyvault-core.test.mjs`, `tests/keyvault-ui.test.mjs`.
- Linii „Stare” și „Offline” în README și metadate (`app-status`, `app-offline`).

### Modificat
- Textul de avertizare despre chei menționează noua opțiune. Hash-urile CSP ale scripturilor inline au fost recalculate.

### Neschimbat
- Nimic șters; fără dependențe noi, fără gazde noi în CSP.

Istoricul anterior (până la 2.0.0, 2026-10-26) este în secțiunea „Istoric / Changelog” din README.md.
