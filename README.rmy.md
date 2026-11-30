# AI Liber — Inteligenca artificiali sâr sa le manușenge

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiuna:** 2.4.4 · **Ultimo neviparipe:** 2026-11-22

Chibi e interfațăqiri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Statusi:** stabili (2.2.0). E parola kaj phandal-ola e API chei si neavi thaj **nane kontrolime katar o trito**.

**Offline:** ando avri than. E interfața thaj e bibliotekă ando pachetos pherdon offline palo angluno dikhipe (service worker); sa o chat-ipe kamel mreža ko provider so alosardo, ači e lokale Ollama / LM Studio serveri thaj o WebLLM model kana si uterdo.

Chat le liberone modelenca artificiali inteligenca vaj le teire API cheienca, thaj jekh ghidosi le butȟe liberone AI-enge, ando jekh HTML file.

**App dživdo:** https://chiuta.github.io/AI-Liber/

![Ekran](screenshot.en.png)

## So si

AI Liber si jekh app ando jekh file (`index.html`) so del jekh chat interfața ko but provideri le chibjakere modelengoro: liberone servisi bi akaunto (sar e Pollinations, DuckDuckGo AI Chat, AI Horde), servisi le teire API cheienca (OpenAI, Anthropic, Gemini, Groq, Mistral, OpenRouter, Perplexity), lokale serveri (Ollama, LM Studio) thaj jekh model so kerel buti direkt ando browser prekal WebLLM. Si ay jekh seciuna jekhe katalogosa le liberone AI-enge, jekh quiz thaj ideji vaš prompti.

## Funcții

- Chat jekhe selectoreja vaš model/provider, bičhalipe le butonosa "➤ Trimite", rakhipe jekhe cererea so džal.
- Jekh bara vaš formatarea Markdown (thulo, italic, strikethrough, kodo, lista, citat, tabela, thaj avre).
- Jekh panou "Konfigurează cheile API" vaš le provideri so kamen chei; e chei si ruminde lokalo, garude le AES-GCM-eha (e app phenel putardes kaj kado nane tikno kriptaripe zorales).
- Jekh buton "Verifică și actualizează modelele" te neviarel e lista le modelengiri.
- Suporto vaš e lokale Ollama serveri (`localhost:11434`) thaj LM Studio (`localhost:1234`) thaj vaš jekh lokalo model ando browser (WebLLM).
- Jekh katalogo "Le maj šukar liberone AI-a", filtrime pe kategorii (Chat, Cercetare, Imaginja, AI Video, Media, Kodo, Ghindipe, Produktivitate, Kreativo) thaj pe "Bi akaunto" / "Lokalo (browser)".
- Jekh panou tele le "⚡ Ideji lesne", "🧠 AI Quiz" thaj "⌨️ Scurtături".
- Interfața pe 8 chibja: romanes, englezikes, frangikes, germanikes, spaniolikes, portugalikes, italikanes, ungrikanes.
- Teksturi vaš privatitate (GDPR), kondiții thaj informacii vaš cookies/lokalo stocare, ande sa e chibja.

## Funcții vaš privatitate (kotar 1.1.0)

- **Verificarea lokalo vaš datele personale angla o bičhalipe** (`FFF.pii`): kana o mesaj džal ko jekh avrutno servisi (Pollinations, DuckDuckGo, AI Horde, servisi le API cheienca), e app rodel lokalo e-mailuri, telefonoske numere, IBAN-uri (mod 97), CNP-uri (cifra de control), karti (Luhn), IP-uri, chei/tokenuri. Te arakhel valsavo, na bičhalel khanči dži kaj tu na alosares: "Maskează le bišardone thaj džan maj dur", "Džan maj dur bi maskare" vaj "Anulează" (o tekstos ačhel ando than). Šaj te mukhes les avri andar o panou kotar o rig (e alosarin ruminel pe). Vaš le lokale modelja (WebLLM, Ollama, LM Studio) o dialogo na sikavel pe, bokh o tekstos na džal avri andar o kompjuteri.
- **Indicatorosi "So džal avri andar kado aparato"** paše o selectoros le modelengoro: "Lokalo: le mesaji ačhen ando browser" (WebLLM), "Lokalo: le mesaji džan numaj ko serveri andar kado kompjuteri" (Ollama/LM Studio) vaj "Le mesaji džan ko <host>" (avrutne servisi). Vaš WebLLM, o indicatorosi phenel kaj e fișiere le modelengere si ladime andar e mreža ko angluno xasnaripe, ali o tekstos na džal avri.
- **Opcionalo lokalo istorikosi le chatengoro (mukhlo sar mangel):** te bišares "Ruminel le chat ando kado aparato", le chat si ruminde ande `localStorage` (cheile `ai-liber.conv`, `ai-liber.hist`), le datele personale maskarde te kames (butonos "Rodel datele personale ando istorikosi"). O panou "🗂 Lokalo istorikosi" si lokalo rodipe pe zurales (`FFF.search`: BM25, diakritice, forme paše, bišarde kotora), ando chat chudipe palpale, čhinipe pe chat, eksporto Markdown.
- **Ruminde kopia le istorikosiri** prekal e etiketa transparencako (Eksporto ruminde, parola). E API chei thaj o sekreto le sesiunako **nane** ando kopia (kontrolime ando jekh test).

### Limiti
- Arakhipe le datele personale si euristikoro (le nave thaj e adresi si tikne pachiabnasa). Na del garancija kaj nane senzitivne date.
- E maskarea kerel buti ko tekstos andar o than le mesajoske, na ko fișiere ladine kana ando chat.
- O istorikosi si les jekh limita le baripaske; kana si pharuvdo, le maj purane chat si čhinde (jekhe mesajosa).

**FFF kit.** Andar `fff-kit` (pastrime ando `index.html`, bi mreža) si xasnarde le modulurja `core, label, bundle, pii, search`: e etiketa transparencako (pala e versiuna ando kotor tele), eksporto/importo/čhinipe `.fff.json` opcionalo AES-GCM + PBKDF2 kriptarimasa, arakhipe lokalo le datele personale thaj lokalo rodipe BM25. E politika CSP **nane parudi** katar e purani versiuna avri andar le hash-uri `sha256` le inline scripturenge (le neve stili si ande `<style>`, phandle le `style-src 'unsafe-inline'` so sas kotar angla; ni jekh neo host na si čhido). E phandipena le neve tekstenge ande fr/it/es/pt/hu/de si automatiko thaj **nane kontrolime le nativone vorbitorenca**. E arakhipe le datele personale si euristikoro: šaj te na arakhel vareso vaj te dikhel vareso fal: na ačhol ando than le teire kontrola.

## Ghidosi le xasnarnaske

1. Putar e app thaj ale e chib andar o selectoros le chibjako (Română, English, Français, Deutsch, Español, Português, Italiano, Magyar).
2. Ale jekh model andar e lista. Le modelja phandle "Bi akaunto" na kamen chei.
3. Vaš jekh provider cheiasa: dab "⚙️ Konfigurează cheile API", dene e chei vaš o provider so kames thaj phand e fereastra.
4. Ghin o mesaj ando than le tekstoske thaj dab Enter vaj "➤ Trimite". Shift+Enter čhivel nevi rinda.
5. Formatarea: Ctrl+B (thulo), Ctrl+I (italic), Ctrl+Z (undo); Esc phandel le ferestre; ↑↓ džan pe lista le modelengiri.
6. Vaš le lokale modelja: starteaz Ollama le `OLLAMA_ORIGINS=* ollama serve` vaj le LM Studio serveri pe portos 1234, pale ale o lokalo model.
7. Xasnar "⚡ Ideji lesne", "🧠 AI Quiz" vaj e seciuna "Le maj šukar liberone AI-a" vaš inspiracija thaj te arakhes servisi.
8. Te čhines le datele, xasnar le opcii phendarde ando fereastra vaš privatitate vaj čhin le datele le siteoske ando browser.

## Privatitate thaj mreža

E app **nane strikto offline**: o chat kerel buti numaj kana kontaktil le servisi so ales tu.

- **Ruminipe le API cheienge:** e chei si kriptarde (AES-GCM) jekhe tesadufiko sekreto so ačhel ande `sessionStorage`; ando praktika ačhen kana nevi încarcarea le jekhe tab, ali **na kana nevo tab vaj restartipe le browseroskoro** (o sekreto xasol, e kriptarde chei ačhen na šaj te ginavdon ande `localStorage`), vaj trubul te dena len palpale. Kontrolime ando jekh test (nevi încarcarea: e chei ačhel; nevo tab: kharo).
- **Lokalo stocare (localStorage):** e chib (`ai-liber.lang`), e API chei garude (`ai-liber.aik.enc_*`, `ai-liber.aik.*`) jekhe salosa (`ai-liber.ksalt`), jekh lokalo lista le modelengiri so ankalde jekh eroare 404 (`ai-liber.404`), jekh preferința le interfațakiri (`ai-liber.sbw`), e opcija te neviarel korkoro e lista le modelengiri (`ai-liber.pollauto`, numaj te bišares la). Ande `sessionStorage`: jekh sekreto le sesiunako (`ailib_ssec`). Thaj: e preferința le verificarea le datele personale (`ai-liber.piiguard`) thaj, numaj te bišares e opcija, o lokalo istorikosi (`ai-liber.hist`, `ai-liber.conv`).
- **Kana pherdol e pagina:** ni jekh cerere automatiko na džal ko Pollinations. E lista dživdi le modelengiri (`https://text.pollinations.ai/models`) rodel pe numaj te dabes "Încarcă palpale le modelja Pollinations" / "Verifică și actualizează modelele" vaj te bišares putardes ando panou kotar o rig "Neviarel korkoro e lista ando startipe" (opt-in, mukhlo sar mangel; e preferința ruminel pe ande `ai-liber.pollauto`). Dži atunči si xasnardo o lokalo katalogo andar e pagina. Kana jekh duma si formuli (`$…$`), o KaTeX pherdol andar `vendor/` (jek origine, SRI kontrola le sănătățasiri).
- **Avrutne hosturi kontaktime, numaj palo jekh tiro kerdipe (bičhalipe mesajoskoro, încarcarea le listakiri, aktivarea le WebLLM):** `text.pollinations.ai`, `auth.pollinations.ai` (Pollinations); `duckduckgo.com` (DuckDuckGo AI Chat); `aihorde.net` (AI Horde); `api.openai.com`, `api.anthropic.com`, `generativelanguage.googleapis.com`, `api.perplexity.ai` thaj le API le avre providerengoro, numaj te xasnares e chei lenghiri; `raw.githubusercontent.com/mlc-ai/binary-mlc-llm-libs/00fe7a40e57e5e8eb9fef87526a4bf28ad5846c0/` (e biblioteka le modelengiri `.wasm`, commit phandlo, kontrolime katar o WebLLM le SHA-256 SRI; numaj kana aktivizines o model ando browser) thaj `huggingface.co/mlc-ai/` (+ `*.huggingface.co`, `*.hf.co`) vaš le zorale, so nane len hash phandlo. O WebLLM korkoro (`@mlc-ai/web-llm@0.2.84`) si ande `vendor/`, na ando jekh CDN.
- Le tire mesaji džan ko provider so alosardo; lenge politici si pe lende. E chei džan numaj ko provider kaske si.
- Le fișiere ladine ando chat si procesime lokalo ando browser (`vendor/mammoth.browser.min.js` vaš .docx, `vendor/pdfjs/` vaš PDF), ali o tekstos ankaldo ashavel ko provider so alosardo jekhe mesajosa. Le katalogi si len avrutne linkuri (numaj navigația, pe klik).
- **CSP:** o inline script si mukhlo numaj le hash-iha `sha256` (nane `'unsafe-inline'` ando `script-src`); le evenimentura le interfațakere si kerde jekhe delegato dispečerosa (`data-onclick`, `data-onchange`, `data-oninput`, `data-onkeydown` + `data-arg`), bi inline atribute `on*`. **Palo sa so parudol ando script, kalkuliz palpale o hash ando meta CSP.** O `script-src` mukhel numaj `'self'` (thaj o inline hash): WebLLM, KaTeX, pdf.js thaj mammoth si pherde andar `vendor/`; ni jekh CDN host na si mukhlo. Dik `NOTICE.md`.
- Le lokale serveri (`localhost`) si kontaktime numaj te alosares len; andar le HTTPS pagini o browser šaj te phandel le kerdipena ko `http://localhost` (mixed content).

## Kriptaripe le parolasa vaš e API chei (kotar 2.1.0, opcionalo)

Ande fereastra "⚙️ API chei" si jekh karta "Protekcija le parolasa". **Mukhli sar mangel**: e chei džan maj dur sar angla (garude le AES-GCM, o sekreto ande `sessionStorage`).

- Kana putares la, e chei le pe-plata provideri so si akana ande sesiuna si kriptarde le **AES-256-GCM**, jekha chei kerdi andar i parola prekal **PBKDF2-SHA256, 600.000 iteracii thaj jekh tesadufiko sal 16 bajtengoro**, thaj ruminde sar jekh plicos ande `ai-liber.aik.vault`. Le purane intrări si čhinde numaj palo so o plicos si ginavdo palpale thaj dekriptime anda sikhavipe (migracija bi xasnaripe). "Phand e protekcija" kerel o anglal-palal palo so tu pačares e parola.
- E app puchel e parola kana putarel pe (šaj te phandes o dialogo; atunči e chei ačhen na šaj) thaj e chei si ruminde numaj ande memorija. "Phand akana" čhivel len avri andar e memorija.
- **Čačipaske limiti:** o kompoņento si tikno thaj **nane kontrolime katar o trito**; e parola na šaj te si anglo palpale (te bisteres la, de palpale e chei); na arakhel pe jekh zalimo script vaj extensija le browseroskiri so kerel buti ande pagina kana e chei si putarde; jekh cini parola šaj te si arakhli offline. O tekstos le kartakoro si ando romanes thaj englezikes (le avre chibja džan pe englezikes).
- Testi: `node tests/keyvault-core.test.mjs` (WebCrypto ande Node: round trip, xasni parola, manipulacija, iteracii) thaj `node tests/keyvault-ui.test.mjs` (browser bi ekran: putaripe, încarcarea palpale, putaripe, ačhaipe chei, phandipe).
- Chibja: e karta thaj le dialogi si ande sa le 8 chibja le interfațakere (RO thaj EN diklo vastesa; FR/IT/ES/PT/DE/HU si **mašini phandipena, na kontrolime le nativone vorbitorenca**). Test: `node tests/keyvault-i18n.test.mjs`.

## AI Liber vs. Nexus fără frontiere

Le duj si jekh-file chat front-endurja thaj lenge si but ando kotor "chat le teire API cheienca"; si ačhade alag ando gindo.

| | AI Liber | Nexus fără frontiere |
|---|---|---|
| Skopos | Jekh vudar vaš sa: liberone modelja bi akaunto, ghidosi vaš liberone AI-a, quiz, ideji vaš prompti | Jekh butjakero instrumento vaš manuša so si len chei: agentura, fluxuri pe pașuri, korkore agentura |
| Servisi bi akaunto / liberone | Va (Pollinations, DuckDuckGo, AI Horde) | Na: trubul jekh chei (vaj jekh lokalo endpoint) |
| Model ando browser (WebLLM) thaj lokalo Ollama / LM Studio | Va | Lokale endpointurja numaj prekal "Custom" |
| Agentura thaj fluxuri le agenturenge | Na | Va |
| Provideri | OpenAI, Anthropic, Gemini, Groq, Mistral, OpenRouter, Perplexity thaj but avre | Anthropic, OpenAI, Google thaj "Custom" (OpenAI-kompatibili) |

Dik ayde: https://chiuta.github.io/Nexus-fara-frontiere/

## Limiti

E AI duma šaj te si xasni; e app sikavel tele o than le mesajoskoro e xoliba "AI šaj te kerel gresheli. Vaš medicinalo/zakonosko/finanțiali informacija — pučh jekhe specialistos" (ande chib le interfațakiri). Le mesaji si procesime le provideri so alosardo, pala lengere politici.

## Dromaripe lokalo / offline

Thav tele `index.html` thaj putar les ando browser. E interfața, o katalogo, o quiz thaj le ghidi kerel buti bi internetos; vaš sa o chat-ipe duma si trubul jekh konekțija ko provider so alosardo (vaj jekh lokalo Ollama/LM Studio serveri so kerel buti ando kompjuteri).

## Licența

MIT — dik o fișieros LICENSE

## Audit

Audit: 2026-10-10 (runda 2: 2026-10-11) — `fetchPollModels()` si akana opt-in (na maj kerel buti ando start vaj ko `visibilitychange` bi tiro zumavipe); o mesaj ando interfața vaš e chei phenel putardes kaj ašen numaj vaš e sesiuna le tabosiri; KaTeX andar cdn.jsdelivr.net (index.html:~7063). O renderosi Markdown le AI dumenge si arakhlo mashkar XSS (testime le `<img onerror>`, `javascript:`, atribute čhide ando href, formuli). Korektiji vaš kontrast thaj focus.

## Autoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf. E app si dini ando duxo le trade-free mișcarasko TROM (trom.tf); o voluntaro ažutoripe si opcionalo.

## Rezumat

AI Liber si jekh HTML chat front-end ando jekh file vaš liberone AI servisi bi akaunto, API-a le teire cheienca (bring-your-own-key), lokale Ollama/LM Studio serveri thaj jekh WebLLM model ando browser, thaj jekh direktorijumi liberone AI instrumentenge, jekh quiz thaj ideji vaš prompti. 8 chibja le interfațakere. E chei si ruminde ande localStorage (garude le AES-GCM, na zurales kriptaripe). O chat trubul internetos ko provider so alosardo. Licența MIT.

## Surse kontrolime ko 02.11.2026
- Anthropic (https://platform.claude.com/docs/en/about-claude/models/overview thaj .../model-deprecations): `claude-sonnet-4-20250514` ankaldo (15 iunia 2026) -> `claude-sonnet-5-5`; `claude-opus-4-6` -> `claude-opus-5-5`; `claude-haiku-4-5-20251001` ačhardo (ša aktivo).
- OpenAI (https://developers.openai.com/api/docs/deprecations): `o1-mini` ankaldo ko 27 oct 2025 -> `gpt-5.6-sol` (o ačhaipe so phenel o OpenAI vaš o3-mini); `gpt-4o` thaj `gpt-4o-mini` ačharde (phandipe planisardo vaš 14 ian 2027).
- Google (https://ai.google.dev/gemini-api/docs/deprecations): `gemini-2.0-flash` phandlo (1 iunia 2026) -> `gemini-3.6-flash`; `gemini-1.5-pro` nane maj ande lista -> `gemini-3.8-flash`.
- Groq (https://console.groq.com/docs/deprecations): `llama-3.3-70b-versatile` phandlo ko 16 aug 2026 -> `openai/gpt-oss-120b`; `mixtral-8x7b-32768` phandlo ko 20 mar 2025 -> `qwen/qwen3.8-27b`.
- Perplexity: `llama-3.1-sonar-large-128k-online` ačhado -> `sonar-pro` (https://community.perplexity.ai/t/seeking-alternatives-for-llama-3-1-sonar-large-128k-online-after-february-22-2025/104).
- DuckDuckGo AI Chat: e lista le liberone modelengiri andar https://duckduckgo.com/duckduckgo-help-pages/duckai/chat-models (o tekstos ando app neviardo); le DuckDuckGo API ID so si ande kodo na šaj te kontrolil pe thaj ačhile na parude.
- Direktorijumi instrumentenge: Tome bišardo (o produkto phandlo ko 30 apr 2025); Ollama -> https://ollama.com; libero ChatGPT = o model GPT Luna (Engadget, aug 2026); Meta AI kerel buti pe Muse Spark; Playground: 10 imaginja vaš sa 3 ori, domeniu playground.com.
- Na kontrolime: le OpenRouter ID-a ":free", o katalogo thaj le limiti le Pollinations (le surse phenen jekh avreske), but le avre intrări andar o direktorijumi.

## Surse kontrolime ko 11.10.2026
- DuckDuckGo AI Chat (duck.ai), libere modelja bi akaunto: TechRadar, "Duck.ai by DuckDuckGo review", 13 iulia 2026 (https://techradar.com/pro/duck-ai-review): Claude 4.5 Haiku, GPT-4o mini, GPT-5 mini, gpt-oss-120b, Llama 4 Scout, Mistral Small 3 24B. Le modelja ande kodo vaš DuckDuckGo (Claude 3 Haiku, Llama 3.1 70B, Mixtral 8x7B, o3-mini) šaj te si ankalde; le API ID le DuckDuckGoskere na šaj te kontrolil pe bi mreža thaj na si parude (e app si "Verifică și actualizează modelele" thaj e lista le modelengiri so ankalen 404).
- Pollinations (tekstos, bi chei, ~1 cerere vaš 15 sek anonimo, opcionalo libero chei): https://free-llm.com/provider/pollinations-ai (e pagina neviardi ando oct 2026).
- Le zakonoske tekstura (versiuna "v1.0 · 12 apr 2026") na si parude ande kadi runda; lengiri data si o hotărîripe le autoroskoro thaj na si paruvdi.

## Istorikosi / Changelog

### 2.0.0 — 2026-10-26
- Nevo **Laboratori le modelengoro** (🧪 ando panou kotar o rig thaj ando bara opral): bičhal o jekh puchipe ko but modelja jekh palal jekh thaj sikav o vaxt dži ko angluno token, o sa vaxt, e karakteri/sek thaj (numaj Chrome) e paruvipe le JS heap-oskoro mesurime ko kado aparato; profil vaš privatitate pe model (ačhel ando browser / numaj o lokalo serveri / savo avrutno host), lokalo registro medianenca pe model thaj le mesajoske pale so kames, eksporto JSON/CSV. O jekh pačipe vaš le avrutne servisi bi chei thaj e jekh verifikacija vaš datele personale sar ando chat si pe lende. Na si mesurime: e memorija GPU/RAM le modelengiri (le browseri na sikaven la).

### 1.4.9 — 2026-10-23
- Le chei le stocarakere si akana le prefixos le appiskoro (`ai-liber.*`); le datele so si (chib, istorikosi, kriptarde API chei, sal) si mutarde korkoro ko start, thaj le purane kopii `.fff.json` šaj te si importime ša.
- fff-kit 1.2.0: stocare bi prefixos tumarde
- Prompti lesne: e kategorija so našti "Produktivitate" si čhidi ando frangikes, germanikes, spaniolikes, portugalikes thaj italikanes (paritate le chibjenge).

### 1.4.7 — 2026-10-22
- E încarcarea le bibliotekenge na pačal maj ko CDN: WebLLM 0.2.84 (thaj KaTeX 0.16.9) si ande `vendor/` thaj pherde andar jek origine; le bibliotekă le modelengiri (`.wasm`) avena andar jekh commit `binary-mlc-llm-libs` phandlo thaj si kontrolime le SHA-256 SRI (na lela pe kana na si jekh). O CSP na maj mukhel `esm.run`, `cdn.jsdelivr.net` vaj sa o `raw.githubusercontent.com`.
- Le ID-a le modelengere Gemma 2 si akana sar o WebLLM 0.2.84 (`gemma-2-*-it-q4f16_1-MLC`). Nevo `NOTICE.md`. Čhido baripe: ~6,4 MB.

- 1.4.6 — 2026-10-22: fff-kit 1.1.4: touch targets thaj minimo baripe le tekstoskoro
- 1.4.5 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 iteracii, protekcija maškar clickjacking
- 1.4.4 — 2026-10-22: Dialogo le pačipaskoro angla o angluno mesaj ko jekh avrutno servisi bi chei (Pollinations, DuckDuckGo, AI Horde); e konfirmacija vaš čhinipe le modelengiri xasnarel jekh dialogo andar e pagina na window.confirm; tekstos ≥ 12 px thaj maj bare checkboxurja ko mobilo.

- 1.4.3 — 2026-10-22: **koreciji**: le nava le AI Horde thaj le lokale modelengere (LM Studio, Ollama) thaj e karta AI Horde ando griglia explore džan akana pala e chib so alosardi.
- **1.4.2 (22 oktombra 2026):** O titlu le paginakoro džal akana pala e chib le interfațakiri; le etikete le listakere le modelengere thaj o katalogo Explore si kerde palpale ando chib ruminde ko start (sas maj ačhe ando romanes palo încarcarea palpale); o tekstos le dialogoskoro vaš e verifikacija le modelengiri si phandado.
- **1.4.1 — 2026-10-19:** e verifikacija le datele personale angla o bičhalipe, o indicatorosi "so džal avri" thaj o opcionalo lokalo istorikosi phendo opral (angliardo ando 1.1.0) si ando akanutni versiuna: sas čhinde xasne ande jekh purano curățipe thaj si kerde palpale jekh sar o jekh sa jekhe neve testenca (`tests/fff-r8.test.mjs`). E interfața (le fal-describe le modelengere ayde) si pe 8 chibja, ungrikanes ayde.
- **1.1.0 — 2026-10-14:** verifikacija lokalo vaš datele personale angla o bičhalipe (`FFF.pii`), indicatorosi "so džal avri", opcionalo lokalo istorikosi so šaj te rodel pe (`FFF.search`), kriptarde kopia `.fff.json` (`FFF.bundle`), etiketa transparencako; testi ando `tests/fff-r8.test.mjs`.
- 1.0.0 — 2026-10-12: e versiuna thaj e data le ultime neviparipaskiri sikavel pe ando app
- **11 oktombra 2026 (runda 7)** — ando panou le API cheienge e nota vaš sigurancija na maj sikavel o `<strong>NOT</strong>` sar si (le HTML tagi si ankalde andar o tekstos pe 7 chibja); o kotor "🤖 AI Models" ando panou kotar o rig thaj le semne "N models (cache/live)" si akana phandade kana paruvel pe e chib; le etikete le specifikacienge le modelengere ("Maj sigo", "Rațiuna", "Programare" thaj avre) si phandade ande EN/FR/IT/ES/PT/DE; le ghidi le providerengere ando Setări sikaven pe englezikes (na romanes) ande chibja so nane RO; o CSP ašavel o hash kalkulime palpale. Le zakonoske tekstura na si parude. 0 greșeli, axe 0 violacii ko 1280×800 thaj 360×740.
- **11 oktombra 2026 (dujto intervencija)** — le 112 inline atribute `on*` (85 alag handlerja) si phandade jekhe delegato dispečerosa ko nivelo `body`, thaj o CSP na maj si les `'unsafe-inline'` ando `script-src` (hash `sha256`); paritatea le komportamentoskiri si kontrolime automatiko ko 12 stări le appiskere (maj but sar 6.800 evenimentura trimise ko purani thaj ko nevi versiuna, le jekh apeluri thaj argumentura, 0 diferenți) thaj le CSP aktivo (0 greșeli, 0 violacii). O katalogo le modelengoro si akana kerdo palpale kana paruvel pe e chib (le etikete "kerel buti ando browser", "Lokalo ando browser", le grupe le rațiunakere na maj ačhen ando purani chib), le ghidi le providerengere ando Setări si len jekh phandipe pe englezikes (ande avre chibja ačhen ando romanes), e etiketa thaj le aria-label le support widget-oskere si phandade pe 7 chibja, thaj le oferti le kredite vaš zumavipe ando ghidi OpenAI/Anthropic si phende sar variabili ("dik o site"), na sar generoze.
- **11 oktombra 2026** — o ekrani le baxtalipaskoro si kerdo palpale kana paruvel pe e chib (angla ačhelas ando romanes ando interfața englezikano/frangikano thaj avre); o banner na maj sikavel le modelja so nane sigurne (GPT-4, Llama 70B, DeepSeek R1…); o ghidi DuckDuckGo si datime thaj si les jekh xoliba vaš le ankalde modelja; jekh nota datimi ando "Explore" vaš e paruvipe le liberone planurengiro; jekh sikavdo mesaj "san offline" pe 7 chibja, na jekh eroare mrežakiri, kana alosares jekh model so kamel internetos; ko 360 px nane maj orizontale pharuvipena (bara opral, pagina Legal).
- Accessibilitate: o kontentos si ande `main` (Legal pagina ayde), jekh sikavdo-na `h1` titlu, o rendo le titluengoro koriginsardo, o support widget si les o rolo `complementary`; axe-core: 0 violacii ko 1280×800 thaj 360×740 ko paginas Chat, Explore, Tips thaj Legal. Le 113 inline atribute `onclick`/`onchange` ačhile (o CSP mukhel `'unsafe-inline'`; te refactoriz len si riskosi bi but regresioni testi). E app nane les numaro versiunakoro.
