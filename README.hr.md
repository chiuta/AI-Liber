# AI Liber — Umjetna inteligencija za sve

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.4.4 · **Posljednje ažuriranje:** 22. studenoga 2026.

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Status:** stabilna (2.2.0). Neobvezno šifriranje API ključeva lozinkom je novo i **nije ga revidirala treća strana**.

**Izvan mreže:** djelomično. Sučelje i uključene biblioteke učitavaju se izvan mreže nakon prvog posjeta (service worker); svaki odgovor u chatu zahtijeva mrežnu vezu s odabranim pružateljem, osim lokalnih poslužitelja Ollama / LM Studio i modela WebLLM nakon što je preuzet.

Razgovarajte s besplatnim modelima umjetne inteligencije ili s vlastitim API ključevima, uz vodič kroz najbolje besplatne UI-jeve, u jednoj jedinoj HTML datoteci.

**Aplikacija uživo:** https://chiuta.github.io/AI-Liber/

![Snimka zaslona](screenshot.en.png)

## Što je to

AI Liber je aplikacija u jednoj datoteci (`index.html`) koja nudi jedno chat sučelje prema nekoliko pružatelja jezičnih modela: besplatne usluge bez računa (primjerice Pollinations, DuckDuckGo AI Chat, AI Horde), usluge s vlastitim API ključem (OpenAI, Anthropic, Gemini, Groq, Mistral, OpenRouter, Perplexity), lokalne poslužitelje (Ollama, LM Studio) i model koji se izvodi izravno u pregledniku putem WebLLM-a. Uključuje i odjeljak s katalogom besplatnih UI-jeva, kviz i ideje za upite.

## Značajke

- Chat s izbornikom modela/pružatelja, slanje gumbom „➤ Pošalji“, zaustavljanje zahtjeva u tijeku.
- Traka za Markdown oblikovanje (podebljano, kurziv, precrtano, kôd, popis, citat, tablica itd.).
- Ploča „Konfiguriraj API ključeve“ za pružatelje koji zahtijevaju ključ; ključevi se čuvaju lokalno, zamaskirani AES-GCM-om (aplikacija izričito upozorava da to nije jaka enkripcija).
- Gumb „Provjeri i ažuriraj modele“ za osvježavanje popisa modela.
- Podrška za lokalne poslužitelje Ollama (`localhost:11434`) i LM Studio (`localhost:1234`) te za lokalni model u pregledniku (WebLLM).
- Katalog „Najbolji besplatni UI-jevi“, koji se može filtrirati po kategoriji (Chat, Istraživanje, Slike, UI video, Mediji, Kôd, Pisanje, Produktivnost, Kreativno) i po „Bez računa“ / „Lokalno (preglednik)“.
- Donja ploča s „⚡ Brze ideje“ (upiti), „🧠 UI kviz“ i „⌨️ Prečaci“.
- Sučelje na 8 jezika: rumunjski, engleski, francuski, njemački, španjolski, portugalski, talijanski, mađarski.
- Tekstovi o privatnosti (GDPR), uvjeti i informacije o kolačićima/lokalnoj pohrani, na svakom jeziku.

## Značajke privatnosti (od 1.1.0)

- **Lokalna provjera osobnih podataka prije slanja** (`FFF.pii`): kada poruka treba otići vanjskoj usluzi (Pollinations, DuckDuckGo, AI Horde, usluge s API ključem), aplikacija lokalno traži e-adrese, telefonske brojeve, IBAN-ove (mod 97), CNP-ove (kontrolna znamenka), kartice (Luhn), IP adrese, ključeve/tokene. Ako nešto pronađe, ne šalje ništa dok ne odaberete: „Maskiraj označene stavke i nastavi“, „Nastavi bez maskiranja“ ili „Odustani“ (tekst ostaje u polju). Može se isključiti iz bočne trake (postavka se pamti). Za lokalne modele (WebLLM, Ollama, LM Studio) dijaloški se prozor ne prikazuje jer tekst ne napušta računalo.
- **Pokazatelj „Što napušta ovaj uređaj“** pokraj izbornika modela: „Lokalno: poruke ostaju u pregledniku“ (WebLLM), „Lokalno: poruke idu samo na poslužitelj na ovom računalu“ (Ollama/LM Studio) ili „Poruke idu na <host>“ (vanjske usluge). Za WebLLM pokazatelj navodi da se datoteke modela preuzimaju s mreže pri prvom korištenju, ali vaš tekst ne napušta uređaj.
- **Neobvezna lokalna povijest razgovora (isključena prema zadanim postavkama):** ako označite „Spremi razgovore na ovom uređaju“, razgovori se čuvaju u `localStorage` (ključevi `ai-liber.conv`, `ai-liber.hist`), s po želji maskiranim osobnim podacima (gumb „Traži osobne podatke u povijesti“). Ploča „🗂 Lokalna povijest“ ima lokalno pretraživanje po značenju (`FFF.search`: BM25, dijakritici, bliski oblici, istaknuti ulomci), nastavak razgovora u chatu, brisanje po razgovoru, izvoz u Markdown.
- **Šifrirana kopija povijesti** putem oznake transparentnosti (Izvezi šifrirano, lozinka). API ključevi i tajna sesije **nisu** uključeni u kopiju (provjereno testom).

### Ograničenja
- Otkrivanje osobnih podataka je heuristično (vlastita imena i adrese imaju nisku pouzdanost). Ne jamči odsutnost osjetljivih podataka.
- Maskiranje se primjenjuje na tekst u polju poruke, ne na datoteke već učitane u chat.
- Povijest ima ograničenje veličine; kada se prekorači, najstariji se razgovori uklanjaju (uz poruku).

**FFF komplet.** Iz `fff-kit` (zalijepljen u `index.html`, bez mreže) koriste se moduli `core, label, bundle, pii, search`: oznaka transparentnosti (pritisnite verziju u podnožju), izvoz/uvoz/brisanje `.fff.json` s neobveznim AES-GCM + PBKDF2 šifriranjem, lokalno otkrivanje osobnih podataka i lokalno BM25 pretraživanje. CSP pravilo **nije promijenjeno** u odnosu na prethodnu verziju osim `sha256` sažetaka ugrađenih skripti (novi su stilovi u `<style>`, obuhvaćeni već postojećim `style-src 'unsafe-inline'`; nije dodan nijedan novi host). Prijevodi novih tekstova na fr/it/es/pt/hu/de automatski su i **nisu provjereni od izvornih govornika**. Otkrivanje osobnih podataka je heuristično: može propustiti ili pogrešno označiti; ne zamjenjuje vašu vlastitu provjeru.

## Korisnički vodič

1. Otvorite aplikaciju i odaberite jezik u izborniku jezika (rumunjski, engleski, Français, Deutsch, Español, Português, Italiano, Magyar).
2. Odaberite model s popisa. Modeli označeni s „Bez računa“ ne zahtijevaju ključ.
3. Za pružatelja s ključem: pritisnite „⚙️ Konfiguriraj API ključeve“, unesite ključ za željenog pružatelja i zatvorite prozor.
4. Napišite poruku u tekstno polje i pritisnite Enter ili „➤ Pošalji“. Shift+Enter umeće novi redak.
5. Oblikovanje: Ctrl+B (podebljano), Ctrl+I (kurziv), Ctrl+Z (poništi); Esc zatvara prozore; ↑↓ kreću se po popisu modela.
6. Za lokalne modele: pokrenite Ollama s `OLLAMA_ORIGINS=* ollama serve` ili poslužitelj LM Studio na portu 1234, zatim odaberite lokalni model.
7. Koristite „⚡ Brze ideje“, „🧠 UI kviz“ ili odjeljak „Najbolji besplatni UI-jevi“ za inspiraciju i otkrivanje usluga.
8. Za brisanje podataka koristite opcije opisane u prozoru o privatnosti ili obrišite podatke web-mjesta u pregledniku.

## Privatnost i mreža

Aplikacija **nije strogo izvan mreže**: chat radi samo kontaktiranjem usluga koje odaberete.

- **Postojanost API ključeva:** ključevi su šifrirani (AES-GCM) nasumičnom tajnom pohranjenom u `sessionStorage`; u praksi prežive ponovno učitavanje iste kartice, ali **ne i novu karticu ni ponovno pokretanje preglednika** (tajna se gubi, šifrirani ključevi ostaju nečitljivi u `localStorage`), pa ih treba ponovno unijeti. Provjereno testom (ponovno učitavanje: ključ ostaje; nova kartica: prazno).
- **Lokalna pohrana (localStorage):** jezik (`ai-liber.lang`), zamaskirani API ključevi (`ai-liber.aik.enc_*`, `ai-liber.aik.*`) sa soli (`ai-liber.ksalt`), lokalni popis modela koji su vratili pogrešku 404 (`ai-liber.404`), postavka sučelja (`ai-liber.sbw`), opcija automatskog ažuriranja popisa modela (`ai-liber.pollauto`, samo ako je označite). U `sessionStorage`: tajna sesije (`ailib_ssec`). Također: postavka provjere osobnih podataka (`ai-liber.piiguard`) i, samo ako označite opciju, lokalna povijest (`ai-liber.hist`, `ai-liber.conv`).
- **Pri učitavanju stranice:** nijedan automatski zahtjev ne šalje se Pollinationsu. Popis modela uživo (`https://text.pollinations.ai/models`) traži se samo ako pritisnete „Ponovno učitaj Pollinations modele“ / „Provjeri i ažuriraj modele“ ili izričito označite, na bočnoj traci, „Automatski ažuriraj popis pri pokretanju“ (po izboru, isključeno prema zadanim postavkama; postavka se čuva u `ai-liber.pollauto`). Do tada se koristi lokalni katalog u stranici. Kada odgovor sadrži formule (`$…$`), KaTeX se učitava iz `vendor/` (isto podrijetlo, uz provjeru cjelovitosti SRI).
- **Kontaktirani vanjski hostovi, tek nakon vaše radnje (slanje poruke, ponovno učitavanje popisa, uključivanje WebLLM-a):** `text.pollinations.ai`, `auth.pollinations.ai` (Pollinations); `duckduckgo.com` (DuckDuckGo AI Chat); `aihorde.net` (AI Horde); `api.openai.com`, `api.anthropic.com`, `generativelanguage.googleapis.com`, `api.perplexity.ai` i API-ji drugih pružatelja, samo ako koristite odgovarajući ključ; `raw.githubusercontent.com/mlc-ai/binary-mlc-llm-libs/00fe7a40e57e5e8eb9fef87526a4bf28ad5846c0/` (biblioteka modela `.wasm`, zakovan commit, provjerava je WebLLM pomoću SHA-256 SRI; samo kad uključite model u pregledniku) i `huggingface.co/mlc-ai/` (+ `*.huggingface.co`, `*.hf.co`) za težine, koje nemaju zakovan sažetak. Sam WebLLM (`@mlc-ai/web-llm@0.2.84`) nalazi se u `vendor/`, a ne na CDN-u.
- Vaše se poruke šalju odabranom pružatelju; primjenjuju se njegova pravila. Ključevi se šalju samo pružatelju kojem pripadaju.
- Datoteke učitane u chat obrađuju se lokalno u pregledniku (`vendor/mammoth.browser.min.js` za .docx, `vendor/pdfjs/` za PDF), ali izdvojeni tekst stiže do odabranog pružatelja zajedno s porukom. Katalozi sadrže vanjske poveznice (samo za navigaciju, na klik).
- **CSP:** ugrađena skripta dopuštena je samo putem sažetka `sha256` (bez `'unsafe-inline'` u `script-src`); događaje sučelja obrađuje delegirani dispečer (`data-onclick`, `data-onchange`, `data-oninput`, `data-onkeydown` + `data-arg`), bez ugrađenih atributa `on*`. **Nakon svake promjene skripte ponovno izračunajte sažetak u CSP meta oznaci.** `script-src` dopušta samo `'self'` (uz ugrađeni sažetak): WebLLM, KaTeX, pdf.js i mammoth učitavaju se iz `vendor/`; nijedan CDN host nije dopušten. Vidi `NOTICE.md`.
- Lokalni poslužitelji (`localhost`) kontaktiraju se samo ako ih odaberete; sa stranica HTTPS preglednik može blokirati pozive prema `http://localhost` (miješani sadržaj).

## Šifriranje API ključeva lozinkom (od 2.1.0, neobvezno)

U prozoru „⚙️ API ključevi“ nalazi se kartica „Zaštita lozinkom“. **Isključena prema zadanim postavkama**: ključevi nastavljaju raditi točno kao prije (zamaskirani AES-GCM-om, tajna u `sessionStorage`).

- Kada je uključite, ključevi plaćenih pružatelja trenutačno dostupni u sesiji šifriraju se pomoću **AES-256-GCM**, ključem izvedenim iz vaše lozinke putem **PBKDF2-SHA256, 600.000 iteracija i nasumične soli od 16 bajtova**, te se pohranjuju kao jedna omotnica u `ai-liber.aik.vault`. Stari se unosi brišu tek nakon što se omotnica uspješno pročita natrag i dešifrira (migracija bez gubitka). „Isključi zaštitu“ radi obrnuto nakon što potvrdite lozinku.
- Aplikacija traži lozinku pri otvaranju (dijalog možete odbaciti; ključevi tada ostaju nedostupni), a ključevi se zatim drže samo u memoriji. „Zaključaj sada“ ih odbacuje iz memorije.
- **Iskrena ograničenja:** komponenta je mala i **nije je revidirala treća strana**; lozinka se ne može oporaviti (ako je zaboravite, ponovno unesite ključeve); ne štiti od zlonamjerne skripte ili proširenja preglednika koje se izvodi na stranici dok su ključevi otključani; kratka se lozinka može pogoditi izvan mreže. Tekst sučelja kartice postoji na rumunjskom i engleskom (ostali jezici vraćaju se na engleski).
- Testovi: `node tests/keyvault-core.test.mjs` (WebCrypto u Nodeu: puni krug, pogrešna lozinka, neovlaštena izmjena, iteracije) i `node tests/keyvault-ui.test.mjs` (preglednik bez sučelja: uključivanje, ponovno učitavanje, otključavanje, dodavanje ključa, isključivanje).
- Jezici: kartica i dijalozi dostupni su na svih 8 jezika sučelja (RO i EN pisani ručno; FR/IT/ES/PT/DE/HU su **strojni prijevodi, koje nisu provjerili izvorni govornici**). Test: `node tests/keyvault-i18n.test.mjs`.

## AI Liber nasuprot Nexus fără frontiere

Oba su chat sučelja u jednoj datoteci i preklapaju se u dijelu „chat s vlastitim API ključem“; namjerno su zasebna.

| | AI Liber | Nexus fără frontiere |
|---|---|---|
| Cilj | Pristupnik za sve: besplatni modeli bez računa, vodič kroz besplatne UI-jeve, kviz, ideje za upite | Radni alat za ljude koji već imaju ključeve: agenti, tokovi po koracima, vlastiti agenti |
| Usluge bez računa / besplatne | Da (Pollinations, DuckDuckGo, AI Horde) | Ne: potreban je ključ (ili lokalna krajnja točka) |
| Model u pregledniku (WebLLM) i lokalni Ollama / LM Studio | Da | Lokalne krajnje točke samo putem „Custom“ |
| Agenti i tokovi agenata | Ne | Da |
| Pružatelji | OpenAI, Anthropic, Gemini, Groq, Mistral, OpenRouter, Perplexity i drugi | Anthropic, OpenAI, Google i „Custom“ (kompatibilan s OpenAI) |

Vidi također: https://chiuta.github.io/Nexus-fara-frontiere/

## Ograničenja

Odgovori UI-ja mogu biti pogrešni; aplikacija ispod polja za poruku prikazuje upozorenje „UI može pogriješiti. Za medicinske/pravne/financijske informacije — posavjetujte se sa stručnjakom“ (na jeziku sučelja). Poruke obrađuju odabrani pružatelji, prema svojim pravilima.

## Pokretanje lokalno / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku. Sučelje, katalog, kviz i vodiči rade bez interneta; za svaki odgovor u chatu potrebna je veza s odabranim pružateljem (ili lokalni poslužitelj Ollama/LM Studio pokrenut na vašem računalu).

## Licenca

MIT — vidi datoteku LICENSE

## Revizija

Revizija: 10. 10. 2026. (2. krug: 11. 10. 2026.) — `fetchPollModels()` sada je po izboru (više se ne izvršava pri pokretanju ni pri `visibilitychange` bez vašeg pristanka); poruka u sučelju o ključevima izričito kaže da traju samo za sesiju kartice; KaTeX s cdn.jsdelivr.net (index.html:~7063). Markdown prikaz odgovora UI-ja zaštićen je od XSS-a (testirano s `<img onerror>`, `javascript:`, ubačenim atributima u href, formulama). Ispravci kontrasta i fokusa.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikacija se nudi u duhu pokreta trade-free TROM (trom.tf); dobrovoljna podrška je neobvezna.

## Sažetak

AI Liber je chat sučelje u jednoj HTML datoteci za besplatne UI usluge bez računa, API-je s vlastitim ključem, lokalne poslužitelje Ollama/LM Studio i model WebLLM u pregledniku, uz imenik besplatnih UI alata, kviz i ideje za upite. 8 jezika sučelja. Ključevi se čuvaju u localStorage (zamaskirani AES-GCM-om, nije jaka enkripcija). Chat zahtijeva pristup internetu prema odabranom pružatelju. Licenca MIT.

## Izvori provjereni 02. 11. 2026.
- Anthropic (https://platform.claude.com/docs/en/about-claude/models/overview i .../model-deprecations): `claude-sonnet-4-20250514` povučen (15. lipnja 2026.) -> `claude-sonnet-5-5`; `claude-opus-4-6` -> `claude-opus-5-5`; `claude-haiku-4-5-20251001` zadržan (i dalje aktivan).
- OpenAI (https://developers.openai.com/api/docs/deprecations): `o1-mini` povučen 27. 10. 2025. -> `gpt-5.6-sol` (zamjena koju OpenAI navodi za o3-mini); `gpt-4o` i `gpt-4o-mini` zadržani (gašenje zakazano za 14. 1. 2027.).
- Google (https://ai.google.dev/gemini-api/docs/deprecations): `gemini-2.0-flash` ugašen (1. lipnja 2026.) -> `gemini-3.6-flash`; `gemini-1.5-pro` više nije na popisu -> `gemini-3.8-flash`.
- Groq (https://console.groq.com/docs/deprecations): `llama-3.3-70b-versatile` ugašen 16. 8. 2026. -> `openai/gpt-oss-120b`; `mixtral-8x7b-32768` ugašen 20. 3. 2025. -> `qwen/qwen3.8-27b`.
- Perplexity: `llama-3.1-sonar-large-128k-online` ukinut -> `sonar-pro` (https://community.perplexity.ai/t/seeking-alternatives-for-llama-3-1-sonar-large-128k-online-after-february-22-2025/104).
- DuckDuckGo AI Chat: popis besplatnih modela s https://duckduckgo.com/duckduckgo-help-pages/duckai/chat-models (tekst u aplikaciji ažuriran); ID-jevi API-ja DuckDuckGoa čvrsto kodirani u aplikaciji ne mogu se provjeriti i ostavljeni su nepromijenjeni.
- Imenik alata: Tome uklonjen (proizvod ugašen 30. 4. 2025.); Ollama -> https://ollama.com; besplatni ChatGPT = model GPT Luna (Engadget, kolovoz 2026.); Meta AI koristi Muse Spark; Playground: 10 slika svaka 3 sata, domena playground.com.
- Nije provjereno: ID-jevi „:free“ na OpenRouteru, katalog i ograničenja Pollinationsa (izvori si proturječe), većina ostalih unosa u imeniku.

## Izvori provjereni 11. 10. 2026.
- DuckDuckGo AI Chat (duck.ai), besplatni modeli bez računa: TechRadar, „Duck.ai by DuckDuckGo review“, 13. srpnja 2026. (https://techradar.com/pro/duck-ai-review): Claude 4.5 Haiku, GPT-4o mini, GPT-5 mini, gpt-oss-120b, Llama 4 Scout, Mistral Small 3 24B. Modeli čvrsto kodirani u aplikaciji za DuckDuckGo (Claude 3 Haiku, Llama 3.1 70B, Mixtral 8x7B, o3-mini) možda su povučeni; ID-jevi API-ja DuckDuckGoa ne mogu se provjeriti bez mreže i nisu mijenjani (aplikacija ima „Provjeri i ažuriraj modele“ i popis modela koji vraćaju 404).
- Pollinations (tekst, bez ključa, ~1 zahtjev/15 s anonimno, neobvezni besplatni ključ): https://free-llm.com/provider/pollinations-ai (stranica ažurirana u listopadu 2026.).
- Pravni tekstovi (verzija „v1.0 · 12. travnja 2026.“) nisu mijenjani u ovom krugu; njihov datum odluka je autora i nije mijenjan.

## Povijest / Dnevnik promjena

### 2.0.0 — 26. 10. 2026.
- Novi **Laboratorij modela** (🧪 na bočnoj i gornjoj traci): pošaljite isto pitanje većem broju modela jedan za drugim i usporedite vrijeme do prvog tokena, ukupno vrijeme, znakove/s i (samo Chrome) promjenu JS heapa izmjerenu na ovom uređaju; profil privatnosti po modelu (ostaje u pregledniku / samo vaš lokalni poslužitelj / koji vanjski host), lokalni registar s medijanima po modelu i vašim željenim odgovorima, izvoz u JSON/CSV. Primjenjuju se isti pristanak za vanjske usluge bez ključa i ista provjera osobnih podataka kao u chatu. Nije izmjereno: GPU/RAM memorija modela (preglednici je ne izlažu).

### 1.4.9 — 23. 10. 2026.
- Ključevi pohrane sada nose prefiks aplikacije (`ai-liber.*`); postojeći podaci (jezik, povijest, šifrirani API ključevi, sol) automatski se migriraju pri pokretanju, a stare kopije `.fff.json` i dalje se mogu uvesti.
- fff-kit 1.2.0: ispravljena pohrana bez prefiksa
- Brzi upiti: kategorija „Produktivnost“ koja je nedostajala dodana je na francuskom, njemačkom, španjolskom, portugalskom i talijanskom (jezična ravnopravnost).

### 1.4.7 — 22. 10. 2026.
- Učitavanje biblioteka više ne vjeruje CDN-u: WebLLM 0.2.84 (i KaTeX 0.16.9) nalaze se u `vendor/` i učitavaju se iz istog podrijetla; biblioteke modela (`.wasm`) dolaze iz zakovanog commita `binary-mlc-llm-libs` i provjeravaju se pomoću SHA-256 SRI (odbijaju se pri nepodudaranju). CSP više ne dopušta `esm.run`, `cdn.jsdelivr.net` niti cijeli `raw.githubusercontent.com`.
- ID-jevi modela Gemma 2 sada odgovaraju WebLLM-u 0.2.84 (`gemma-2-*-it-q4f16_1-MLC`). Novi `NOTICE.md`. Dodana veličina: ~6,4 MB.

- 1.4.6 — 22. 10. 2026.: fff-kit 1.1.4: ciljevi dodira i najmanja veličina teksta
- 1.4.5 — 22. 10. 2026.: fff-kit 1.1.2: PBKDF2 600.000 iteracija, zaštita od clickjackinga
- 1.4.4 — 22. 10. 2026.: Dijalog za pristanak prije prve poruke vanjskoj usluzi bez ključa (Pollinations, DuckDuckGo, AI Horde); potvrda uklanjanja modela koristi dijalog u stranici umjesto window.confirm; tekst ≥ 12 px i veći potvrdni okviri na mobitelu.

- 1.4.3 — 22. 10. 2026.: **ispravak**: nazivi AI Horde i lokalnih modela (LM Studio, Ollama) te kartica AI Horde u mreži za istraživanje sada prate odabrani jezik.
- **1.4.2 (22. listopada 2026.):** Naslov stranice sada prati jezik sučelja; oznake popisa modela i katalog Istraži pri pokretanju se ponovno grade na spremljenom jeziku (prije su nakon ponovnog učitavanja ostajali na rumunjskom); tekst dijaloga za provjeru modela preveden je.
- **1.4.1 — 19. 10. 2026.:** provjera osobnih podataka prije slanja, pokazatelj „što napušta“ i neobvezna lokalna povijest opisani gore (uvedeni u 1.1.0) prisutni su u trenutačnoj verziji: bili su pogreškom uklonjeni pri ranijem čišćenju i ponovno su implementirani s istim ponašanjem i novim testovima (`tests/fff-r8.test.mjs`). Sučelje (uključujući opise modela) dostupno je na 8 jezika, uključujući mađarski.
- **1.1.0 — 14. 10. 2026.:** lokalna provjera osobnih podataka prije slanja (`FFF.pii`), pokazatelj „što napušta“, neobvezna lokalna povijest s pretraživanjem (`FFF.search`), šifrirana kopija `.fff.json` (`FFF.bundle`), oznaka transparentnosti; testovi u `tests/fff-r8.test.mjs`.
- 1.0.0 — 12. 10. 2026.: verzija i datum posljednjeg ažuriranja prikazuju se u aplikaciji
- **11. listopada 2026. (7. krug)** — u ploči API ključeva sigurnosna napomena više ne prikazuje doslovno `<strong>NOT</strong>` (HTML oznake uklonjene su iz teksta na 7 jezika); zaglavlje „🤖 UI modeli“ u bočnoj ploči i značke „N modela (predmemorija/uživo)“ sada se prevode pri promjeni jezika; oznake specifikacija modela („Najbrži“, „Zaključivanje“, „Programiranje“ itd.) prevedene su na EN/FR/IT/ES/PT/DE; vodiči pružatelja u Postavkama prikazuju se na engleskom (ne na rumunjskom) u jezicima koji nisu RO; CSP zadržava ponovno izračunati sažetak. Pravni tekstovi nisu mijenjani. 0 pogrešaka, axe 0 kršenja pri 1280×800 i 360×740.
- **11. listopada 2026. (druga intervencija)** — 112 ugrađenih atributa `on*` (85 različitih rukovatelja) zamijenjeno je delegiranim dispečerom na razini `body`, a CSP više nema `'unsafe-inline'` u `script-src` (sažetak `sha256`); ravnopravnost ponašanja automatski je provjerena na 12 stanja aplikacije (preko 6.800 događaja pokrenutih na staroj i novoj verziji, isti pozivi i argumenti, 0 razlika) i uz aktivan CSP (0 pogrešaka, 0 kršenja). Katalog modela sada se ponovno gradi pri promjeni jezika (oznake „radi u pregledniku“, „Lokalno u pregledniku“, skupine zaključivanja više ne ostaju na starom jeziku), vodiči pružatelja u Postavkama imaju prijevod na engleski (u ostalim jezicima ostaju na rumunjskom), oznaka i aria-oznake widgeta za podršku prevedene su na 7 jezika, a ponude probnih kredita u vodičima za OpenAI/Anthropic formulirane su kao promjenjive („provjerite web-mjesto“), a ne kao obećanja.
- **11. listopada 2026.** — početni se zaslon ponovno generira pri promjeni jezika (prije je ostajao na rumunjskom u sučelju na engleskom/francuskom itd.); natpis više ne navodi kratkotrajne modele (GPT-4, Llama 70B, DeepSeek R1…); vodič za DuckDuckGo je datiran i nosi upozorenje o povučenim modelima; datirana napomena u „Istraži“ o promjeni besplatnih planova; jasna poruka „niste na mreži“ (7 jezika) umjesto mrežne pogreške kad odaberete model koji zahtijeva internet; na 360 px više nema vodoravnog preljeva (gornja traka, stranica Pravno).
- Pristupačnost: sadržaj je u `main` (uključujući stranicu Pravno), vizualno skriveno zaglavlje `h1`, ispravljen redoslijed naslova, widget za podršku ima ulogu `complementary`; axe-core: 0 kršenja pri 1280×800 i 360×740 na stranicama Chat, Istraži, Savjeti i Pravno. 113 ugrađenih atributa `onclick`/`onchange` ostalo je (CSP dopušta `'unsafe-inline'`; njihovo preoblikovanje bilo bi rizično bez opsežnih regresijskih testova). Aplikacija nema broj verzije.
