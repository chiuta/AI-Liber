# AI Liber — Artefarita inteligento por ĉiuj

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.4.4 · **Laste ĝisdatigita:** 22 novembro 2026

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Stato:** stabila (2.2.0). La nedeviga pasvorta ĉifrado de la API-ŝlosiloj estas nova kaj **ne estis revizita de tria partio**.

**Senrete:** parte. La interfaco kaj la kunigitaj bibliotekoj ŝargiĝas senrete post la unua vizito (service worker); ĉiu ĉat-respondo bezonas retan konekton al la elektita provizanto, krom lokaj serviloj Ollama / LM Studio kaj la modelo WebLLM post ĝia elŝuto.

Babilu kun senpagaj modeloj de artefarita inteligento aŭ kun viaj propraj API-ŝlosiloj, plus gvidilo pri la plej bonaj senpagaj AI-oj, en unu sola HTML-dosiero.

**Vivanta apo:** https://chiuta.github.io/AI-Liber/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

AI Liber estas unudosiera apo (`index.html`), kiu proponas unu ĉatan interfacon al pluraj provizantoj de lingvaj modeloj: senpagaj servoj sen konto (ekzemple Pollinations, DuckDuckGo AI Chat, AI Horde), servoj kun via propra API-ŝlosilo (OpenAI, Anthropic, Gemini, Groq, Mistral, OpenRouter, Perplexity), lokaj serviloj (Ollama, LM Studio) kaj modelo funkcianta rekte en la retumilo per WebLLM. Ĝi ankaŭ enhavas sekcion kun katalogo de senpagaj AI-oj, kvizon kaj ideojn por promptoj.

## Funkcioj

- Ĉato kun elektilo de modelo/provizanto, sendado per la butono "➤ Sendi", haltigo de pendanta peto.
- Markdown-formata breto (grasa, kursiva, trastrekita, kodo, listo, citaĵo, tabelo ktp.).
- Panelo "Agordi API-ŝlosilojn" por la provizantoj, kiuj postulas ŝlosilon; la ŝlosiloj estas konservataj loke, malklarigitaj per AES-GCM (la apo eksplicite avertas, ke tio ne estas forta ĉifrado).
- Butono "Kontroli kaj ĝisdatigi modelojn" por refreŝigi la liston de modeloj.
- Subteno por lokaj serviloj Ollama (`localhost:11434`) kaj LM Studio (`localhost:1234`) kaj por loka modelo en la retumilo (WebLLM).
- Katalogo "Plej bonaj senpagaj AI-oj", filtrebla laŭ kategorio (Ĉato, Esplorado, Bildoj, AI-video, Aŭdvidaĵoj, Kodo, Verkado, Produktiveco, Kreivo) kaj laŭ "Sen konto" / "Loka (retumilo)".
- Malsupra panelo kun "⚡ Rapidaj ideoj" (promptoj), "🧠 AI-kvizo" kaj "⌨️ Fulmklavoj".
- Interfaco en 8 lingvoj: rumana, angla, franca, germana, hispana, portugala, itala, hungara.
- Privatecaj tekstoj (GDPR), kondiĉoj kaj informoj pri kukioj/loka konservado, en ĉiu lingvo.

## Privatecaj funkcioj (ekde 1.1.0)

- **Loka kontrolo de personaj datenoj antaŭ sendo** (`FFF.pii`): kiam la mesaĝo iras al ekstera servo (Pollinations, DuckDuckGo, AI Horde, servoj kun API-ŝlosilo), la apo serĉas loke retpoŝtadresojn, telefonnumerojn, IBAN-ojn (mod 97), CNP-ojn (kontrolcifero), kartojn (Luhn), IP-adresojn, ŝlosilojn/ĵetonojn. Se ĝi trovas ion, ĝi sendas nenion ĝis vi elektas: "Maski la markitajn erojn kaj daŭrigi", "Daŭrigi sen maski" aŭ "Nuligi" (la teksto restas en la kampo). Ĝi estas malŝalteblas el la flanka breto (la prefero estas konservata). Por lokaj modeloj (WebLLM, Ollama, LM Studio) la dialogo ne montriĝas, ĉar la teksto ne forlasas la komputilon.
- **Indikilo "Kio forlasas ĉi tiun aparaton"** apud la modelelektilo: "Loke: la mesaĝoj restas en la retumilo" (WebLLM), "Loke: la mesaĝoj iras nur al la servilo en ĉi tiu komputilo" (Ollama/LM Studio) aŭ "La mesaĝoj iras al <host>" (eksteraj servoj). Por WebLLM, la indikilo precizigas, ke la modelaj dosieroj estas elŝutataj el la reto ĉe la unua uzo, sed via teksto ne foriras.
- **Nedeviga loka historio de konversacioj (defaŭlte malŝaltita):** se vi markas "Konservi konversaciojn en ĉi tiu aparato", la konversacioj estas konservataj en `localStorage` (ŝlosiloj `ai-liber.conv`, `ai-liber.hist`), kun maskitaj personaj datenoj se vi volas (butono "Serĉi personajn datenojn en la historio"). La panelo "🗂 Loka historio" havas lokan serĉon laŭ senco (`FFF.search`: BM25, diakritaj signoj, proksimaj formoj, markitaj fragmentoj), daŭrigon de konversacio en la ĉato, forigon po konversacio, eksporton en Markdown.
- **Ĉifrita kopio de la historio** per la travidebla etikedo (Eksporti ĉifrite, pasvorto). La API-ŝlosiloj kaj la seanca sekreto **ne** estas inkluzivitaj en la kopio (kontrolite per testo).

### Limoj
- La detekto de personaj datenoj estas heŭristika (proprajn nomojn kaj adresojn ĝi rekonas kun malalta fido). Ĝi ne garantias la foreston de sentemaj datenoj.
- La maskado validas por la teksto en la mesaĝa kampo, ne por dosieroj jam alŝutitaj al la ĉato.
- La historio havas grandecan limon; kiam ĝi estas superita, la plej malnovaj konversacioj estas forigataj (kun mesaĝo).

**FFF-ilaro.** El `fff-kit` (algluita en `index.html`, sen reto) estas uzataj la moduloj `core, label, bundle, pii, search`: la travidebla etikedo (premu la version en la piedlinio), eksporto/importo/forigo de `.fff.json` kun nedeviga ĉifrado AES-GCM + PBKDF2, loka detekto de personaj datenoj kaj loka BM25-serĉo. La CSP-politiko **ne estis ŝanĝita** kompare kun la antaŭa versio, krom la `sha256`-haŝoj de la enliniaj skriptoj (la novaj stiloj estas en `<style>`, kovrataj de la jam ekzistanta `style-src 'unsafe-inline'`; neniu nova gastigo estis aldonita). La tradukoj de la novaj tekstoj al fr/it/es/pt/hu/de estas aŭtomataj kaj **ne kontrolitaj de denaskaj parolantoj**. La detekto de personaj datenoj estas heŭristika: ĝi povas preterlasi aŭ erare marki; ĝi ne anstataŭas vian propran kontroladon.

## Uzgvidilo

1. Malfermu la apon kaj elektu la lingvon per la lingvoelektilo (rumana, angla, Français, Deutsch, Español, Português, Italiano, Magyar).
2. Elektu modelon el la listo. Modeloj markitaj "Sen konto" ne postulas ŝlosilon.
3. Por provizanto kun ŝlosilo: premu "⚙️ Agordi API-ŝlosilojn", enigu la ŝlosilon por la dezirata provizanto kaj fermu la fenestron.
4. Skribu la mesaĝon en la tekstokampo kaj premu Enter aŭ "➤ Sendi". Shift+Enter enmetas novan linion.
5. Formatado: Ctrl+B (grasa), Ctrl+I (kursiva), Ctrl+Z (malfari); Esc fermas la fenestrojn; ↑↓ navigas en la modellisto.
6. Por lokaj modeloj: startigu Ollama per `OLLAMA_ORIGINS=* ollama serve` aŭ la servilon de LM Studio en pordo 1234, poste elektu la lokan modelon.
7. Uzu "⚡ Rapidaj ideoj", "🧠 AI-kvizo" aŭ la sekcion "Plej bonaj senpagaj AI-oj" por inspiro kaj por malkovri servojn.
8. Por forigi la datenojn, uzu la opciojn priskribitajn en la privateca fenestro aŭ viŝu la datenojn de la retejo en la retumilo.

## Privateco kaj reto

La apo **ne estas strikte senreta**: la ĉato funkcias nur kontaktante la servojn, kiujn vi elektas.

- **Persisto de la API-ŝlosiloj:** la ŝlosiloj estas ĉifritaj (AES-GCM) per hazarda sekreto konservata en `sessionStorage`; praktike ili travivas relegon de la sama langeto, sed **ne novan langeton nek restartigon de la retumilo** (la sekreto perdiĝas, la ĉifritaj ŝlosiloj restas nelegeblaj en `localStorage`), do ili devas esti reenigitaj. Kontrolite per testo (relego: la ŝlosilo restas; nova langeto: malplena).
- **Loka konservado (localStorage):** la lingvo (`ai-liber.lang`), malklarigitaj API-ŝlosiloj (`ai-liber.aik.enc_*`, `ai-liber.aik.*`) kun salo (`ai-liber.ksalt`), loka listo de modeloj, kiuj redonis eraron 404 (`ai-liber.404`), interfaca prefero (`ai-liber.sbw`), la opcio aŭtomate ĝisdatigi la liston de modeloj (`ai-liber.pollauto`, nur se vi markas ĝin). En `sessionStorage`: seanca sekreto (`ailib_ssec`). Ankaŭ: la prefero pri kontrolo de personaj datenoj (`ai-liber.piiguard`) kaj, nur se vi markas la opcion, la loka historio (`ai-liber.hist`, `ai-liber.conv`).
- **Ĉe ŝargo de la paĝo:** neniu aŭtomata peto estas sendata al Pollinations. La viva modellisto (`https://text.pollinations.ai/models`) estas petata nur se vi premas "Reŝargi modelojn de Pollinations" / "Kontroli kaj ĝisdatigi modelojn" aŭ eksplicite markas, en la flanka breto, "Aŭtomate ĝisdatigi la liston ĉe starto" (aliĝe, defaŭlte malŝaltita; la prefero estas konservata en `ai-liber.pollauto`). Ĝis tiam estas uzata la loka katalogo en la paĝo. Kiam respondo enhavas formulojn (`$…$`), KaTeX estas ŝargata el `vendor/` (sama origino, kun kontrolo de integreco SRI).
- **Triaj gastigoj kontaktataj, nur post ago de vi (sendo de mesaĝo, reŝargo de la listo, ŝaltado de WebLLM):** `text.pollinations.ai`, `auth.pollinations.ai` (Pollinations); `duckduckgo.com` (DuckDuckGo AI Chat); `aihorde.net` (AI Horde); `api.openai.com`, `api.anthropic.com`, `generativelanguage.googleapis.com`, `api.perplexity.ai` kaj API-oj de aliaj provizantoj, nur se vi uzas la respektivan ŝlosilon; `raw.githubusercontent.com/mlc-ai/binary-mlc-llm-libs/00fe7a40e57e5e8eb9fef87526a4bf28ad5846c0/` (la modela biblioteko `.wasm`, fiksita commit, kontrolata de WebLLM per SHA-256 SRI; nur kiam vi ŝaltas la modelon en la retumilo) kaj `huggingface.co/mlc-ai/` (+ `*.huggingface.co`, `*.hf.co`) por la pezoj, kiuj ne havas fiksitan haŝon. WebLLM mem (`@mlc-ai/web-llm@0.2.84`) estas en `vendor/`, ne en CDN.
- Viaj mesaĝoj estas senditaj al la elektita provizanto; ĝiaj politikoj validas. La ŝlosiloj estas senditaj nur al la provizanto, al kiu ili apartenas.
- Dosieroj alŝutitaj al la ĉato estas prilaborataj loke en la retumilo (`vendor/mammoth.browser.min.js` por .docx, `vendor/pdfjs/` por PDF), sed la eltirita teksto atingas la elektitan provizanton kune kun la mesaĝo. La katalogoj enhavas eksterajn ligilojn (nur navigado, per alklako).
- **CSP:** la enlinia skripto estas permesata nur per `sha256`-haŝo (neniu `'unsafe-inline'` en `script-src`); la UI-eventoj estas traktataj de delegita dispeĉero (`data-onclick`, `data-onchange`, `data-oninput`, `data-onkeydown` + `data-arg`), sen enliniaj `on*`-atributoj. **Post ĉiu ŝanĝo de la skripto, rekalkulu la haŝon en la CSP-meta.** `script-src` permesas nur `'self'` (plus la enlinian haŝon): WebLLM, KaTeX, pdf.js kaj mammoth estas ŝargataj el `vendor/`; neniu CDN-gastigo estas permesata. Vidu `NOTICE.md`.
- Lokaj serviloj (`localhost`) estas kontaktataj nur se vi elektas ilin; el HTTPS-paĝoj la retumilo povas bloki alvokojn al `http://localhost` (miksita enhavo).

## Pasvorta ĉifrado de API-ŝlosiloj (ekde 2.1.0, nedeviga)

En la fenestro "⚙️ API-ŝlosiloj" estas karto "Pasvorta protekto". **Defaŭlte malŝaltita**: la ŝlosiloj daŭre funkcias precize kiel antaŭe (malklarigitaj per AES-GCM, sekreto en `sessionStorage`).

- Kiam vi ŝaltas ĝin, la ŝlosiloj de pagendaj provizantoj nuntempe disponeblaj en la seanco estas ĉifritaj per **AES-256-GCM**, kun ŝlosilo derivita el via pasvorto per **PBKDF2-SHA256, 600 000 iteracioj kaj hazarda 16-bajta salo**, kaj konservitaj kiel unu koverto en `ai-liber.aik.vault`. La malnovaj enskriboj estas forigataj nur post kiam la koverto estis relegita kaj sukcese malĉifrita (migrado sen perdo). "Malŝalti protekton" faras la inverson post kiam vi konfirmas la pasvorton.
- La apo petas la pasvorton ĉe malfermo (vi povas forlasi la dialogon; la ŝlosiloj tiam restas nedisponeblaj) kaj la ŝlosiloj estas poste tenataj nur en memoro. "Ŝlosi nun" forigas ilin el la memoro.
- **Honestaj limoj:** la komponanto estas malgranda kaj **ne estis revizita de tria partio**; la pasvorto ne rehaveblas (se vi forgesas ĝin, enigu la ŝlosilojn denove); ĝi ne protektas kontraŭ malica skripto aŭ retumila etendaĵo funkcianta en la paĝo dum la ŝlosiloj estas malŝlositaj; mallonga pasvorto povas esti diveno senrete. La interfaca teksto de la karto ekzistas en la rumana kaj angla (aliaj lingvoj revenas al la angla).
- Testoj: `node tests/keyvault-core.test.mjs` (WebCrypto en Node: tuta cirkulo, malĝusta pasvorto, fuŝado, iteracioj) kaj `node tests/keyvault-ui.test.mjs` (senkapa retumilo: ŝalti, reŝargi, malŝlosi, aldoni ŝlosilon, malŝalti).
- Lingvoj: la karto kaj la dialogoj estas disponeblaj en ĉiuj 8 interfacaj lingvoj (RO kaj EN skribitaj mane; FR/IT/ES/PT/DE/HU estas **maŝinaj tradukoj, nekontrolitaj de denaskaj parolantoj**). Testo: `node tests/keyvault-i18n.test.mjs`.

## AI Liber kontraŭ Nexus fără frontiere

Ambaŭ estas unudosieraj ĉat-fasadoj kaj ili interkovras en la parto "ĉati per via propra API-ŝlosilo"; ili estas konscie tenataj apartaj.

| | AI Liber | Nexus fără frontiere |
|---|---|---|
| Celo | Pordo por ĉiuj: senpagaj modeloj sen konto, gvidilo pri senpagaj AI-oj, kvizo, ideoj por promptoj | Labora ilo por homoj, kiuj jam havas ŝlosilojn: agentoj, paŝaj fluoj, propraj agentoj |
| Servoj sen konto / senpagaj | Jes (Pollinations, DuckDuckGo, AI Horde) | Ne: necesas ŝlosilo (aŭ loka finpunkto) |
| Modelo en la retumilo (WebLLM) kaj loka Ollama / LM Studio | Jes | Lokaj finpunktoj nur per "Custom" |
| Agentoj kaj agentaj fluoj | Ne | Jes |
| Provizantoj | OpenAI, Anthropic, Gemini, Groq, Mistral, OpenRouter, Perplexity kaj pli | Anthropic, OpenAI, Google kaj "Custom" (kongrua kun OpenAI) |

Vidu ankaŭ: https://chiuta.github.io/Nexus-fara-frontiere/

## Limigoj

Respondoj de AI povas esti malĝustaj; la apo montras sub la mesaĝa kampo la averton "AI povas erari. Por medicinaj/juraj/financaj informoj — konsultu fakulon" (en la interfaca lingvo). La mesaĝoj estas prilaborataj de la elektitaj provizantoj, laŭ iliaj politikoj.

## Loka / senreta funkciigo

Elŝutu `index.html` kaj malfermu ĝin en retumilo. La interfaco, la katalogo, la kvizo kaj la gvidiloj funkcias sen interreto; por ĉiu ĉat-respondo vi bezonas konekton al la elektita provizanto (aŭ lokan servilon Ollama/LM Studio funkciantan en via komputilo).

## Licenco

MIT — vidu la dosieron LICENSE

## Revizio

Revizio: 2026-10-10 (dua rondo: 2026-10-11) — `fetchPollModels()` nun estas aliĝa (ĝi ne plu funkcias ĉe starto aŭ ĉe `visibilitychange` sen via konsento); la mesaĝo en la interfaco pri la ŝlosiloj eksplicite diras, ke ili daŭras nur dum la seanco de la langeto; KaTeX el cdn.jsdelivr.net (index.html:~7063). La Markdown-bildigo de la respondoj de AI estas protektita kontraŭ XSS (testita per `<img onerror>`, `javascript:`, injektitaj atributoj en href, formuloj). Riparoj de kontrasto kaj fokuso.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf. La apo estas proponata en la spirito de la trade-free movado TROM (trom.tf); libervola subteno estas nedeviga.

## Resumo

AI Liber estas unudosiera HTML-ĉatfasado por senpagaj AI-servoj sen konto, API-oj kun propra ŝlosilo, lokaj serviloj Ollama/LM Studio kaj modelo WebLLM en la retumilo, plus adresaro de senpagaj AI-iloj, kvizo kaj ideoj por promptoj. 8 interfacaj lingvoj. La ŝlosiloj estas konservataj en localStorage (malklarigitaj per AES-GCM, ne forta ĉifrado). La ĉato bezonas interretan aliron al la elektita provizanto. Licenco MIT.

## Fontoj kontrolitaj la 02.11.2026
- Anthropic (https://platform.claude.com/docs/en/about-claude/models/overview kaj .../model-deprecations): `claude-sonnet-4-20250514` retiriĝis (15 junio 2026) -> `claude-sonnet-5-5`; `claude-opus-4-6` -> `claude-opus-5-5`; `claude-haiku-4-5-20251001` konservita (ankoraŭ aktiva).
- OpenAI (https://developers.openai.com/api/docs/deprecations): `o1-mini` retiriĝis la 27 okt. 2025 -> `gpt-5.6-sol` (la anstataŭaĵo, kiun OpenAI nomas por o3-mini); `gpt-4o` kaj `gpt-4o-mini` konservitaj (haltigo planita por la 14 jan. 2027).
- Google (https://ai.google.dev/gemini-api/docs/deprecations): `gemini-2.0-flash` haltigita (1 junio 2026) -> `gemini-3.6-flash`; `gemini-1.5-pro` ne plu listigita -> `gemini-3.8-flash`.
- Groq (https://console.groq.com/docs/deprecations): `llama-3.3-70b-versatile` haltigita la 16 aŭg. 2026 -> `openai/gpt-oss-120b`; `mixtral-8x7b-32768` haltigita la 20 mar. 2025 -> `qwen/qwen3.8-27b`.
- Perplexity: `llama-3.1-sonar-large-128k-online` ĉesigita -> `sonar-pro` (https://community.perplexity.ai/t/seeking-alternatives-for-llama-3-1-sonar-large-128k-online-after-february-22-2025/104).
- DuckDuckGo AI Chat: listo de senpagaj modeloj el https://duckduckgo.com/duckduckgo-help-pages/duckai/chat-models (teksto en la apo ĝisdatigita); la API-identigiloj de DuckDuckGo fiksitaj en la apo ne povas esti kontrolitaj kaj restis neŝanĝitaj.
- Ilo-adresaro: Tome forigita (produkto fermita la 30 apr. 2025); Ollama -> https://ollama.com; senpaga ChatGPT = la modelo GPT Luna (Engadget, aŭgusto 2026); Meta AI funkcias per Muse Spark; Playground: 10 bildoj ĉiun 3 horojn, domajno playground.com.
- Nekontrolite: la ":free"-identigiloj de OpenRouter, la katalogo kaj limoj de Pollinations (la fontoj kontraŭdiras unu la alian), plejparto de aliaj adresaraj eroj.

## Fontoj kontrolitaj la 11.10.2026
- DuckDuckGo AI Chat (duck.ai), senpagaj modeloj sen konto: TechRadar, "Duck.ai by DuckDuckGo review", 13 julio 2026 (https://techradar.com/pro/duck-ai-review): Claude 4.5 Haiku, GPT-4o mini, GPT-5 mini, gpt-oss-120b, Llama 4 Scout, Mistral Small 3 24B. La modeloj fiksitaj en la apo por DuckDuckGo (Claude 3 Haiku, Llama 3.1 70B, Mixtral 8x7B, o3-mini) povas esti retiritaj; la API-identigiloj de DuckDuckGo ne povas esti kontrolitaj sen reto kaj ne estis ŝanĝitaj (la apo havas "Kontroli kaj ĝisdatigi modelojn" kaj la liston de modeloj, kiuj redonas 404).
- Pollinations (teksto, sen ŝlosilo, ~1 peto/15 s anonime, nedeviga senpaga ŝlosilo): https://free-llm.com/provider/pollinations-ai (paĝo ĝisdatigita en oktobro 2026).
- La juraj tekstoj (versio "v1.0 · 12 aprilo 2026") ne estis modifitaj en ĉi tiu rondo; ilia dato estas decido de la aŭtoro kaj ne estis ŝanĝita.

## Historio / Ŝanĝolisto

### 2.0.0 — 2026-10-26
- Nova **Modela laboratorio** (🧪 en la flanka breto kaj la supra breto): sendu la saman demandon al pluraj modeloj unu post la alia kaj komparu tempon ĝis la unua ĵetono, tutan tempon, signojn/s kaj (nur Chrome) ŝanĝon de JS-amaso mezuritan en ĉi tiu aparato; privateca profilo po modelo (restas en la retumilo / nur via loka servilo / kiu ekstera gastigo), loka registro kun medianoj po modelo kaj viaj preferataj respondoj, eksporto JSON/CSV. La sama konsento por eksteraj servoj sen ŝlosilo kaj la sama kontrolo de personaj datenoj kiel en la ĉato validas. Ne mezurita: GPU/RAM-memoro de la modelo (retumiloj ne malkaŝas ĝin).

### 1.4.9 — 2026-10-23
- La konservaj ŝlosiloj nun portas la prefikson de la apo (`ai-liber.*`); ekzistantaj datenoj (lingvo, historio, ĉifritaj API-ŝlosiloj, salo) estas migrataj aŭtomate ĉe starto, kaj malnovaj `.fff.json`-kopioj ankoraŭ povas esti importataj.
- fff-kit 1.2.0: riparita neprefiksita konservado
- Rapidaj promptoj: la mankanta kategorio "Produktiveco" estis aldonita en la franca, germana, hispana, portugala kaj itala (lingva egaleco).

### 1.4.7 — 2026-10-22
- La ŝargo de bibliotekoj ne plu fidas CDN-on: WebLLM 0.2.84 (kaj KaTeX 0.16.9) estas en `vendor/` kaj ŝargataj el la sama origino; la modelaj bibliotekoj (`.wasm`) venas el fiksita commit de `binary-mlc-llm-libs` kaj estas kontrolataj per SHA-256 SRI (rifuzataj ĉe malakordo). La CSP ne plu permesas `esm.run`, `cdn.jsdelivr.net` nek la tutan `raw.githubusercontent.com`.
- La identigiloj de la modeloj Gemma 2 nun kongruas kun WebLLM 0.2.84 (`gemma-2-*-it-q4f16_1-MLC`). Nova `NOTICE.md`. Aldonita grandeco: ~6,4 MB.

- 1.4.6 — 2026-10-22: fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma teksta grandeco
- 1.4.5 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iteracioj, protekto kontraŭ clickjacking
- 1.4.4 — 2026-10-22: Konsenta dialogo antaŭ la unua mesaĝo al ekstera servo sen ŝlosilo (Pollinations, DuckDuckGo, AI Horde); la konfirmo de forigo de modelo uzas dialogon en la paĝo anstataŭ window.confirm; teksto ≥ 12 px kaj pli grandaj markobutonoj en poŝtelefono.

- 1.4.3 — 2026-10-22: **riparo**: la nomoj de AI Horde kaj de lokaj modeloj (LM Studio, Ollama) kaj la karto AI Horde en la esplora krado nun sekvas la elektitan lingvon.
- **1.4.2 (22 oktobro 2026):** La titolo de la paĝo nun sekvas la interfacan lingvon; la etikedoj de la modellisto kaj la katalogo "Esplori" estas rekonstruataj en la konservita lingvo ĉe starto (antaŭe ili restis rumanaj post relego); la teksto de la dialogo pri kontrolo de modeloj estas tradukita.
- **1.4.1 — 2026-10-19:** la kontrolo de personaj datenoj antaŭ sendo, la indikilo "kio foriras" kaj la nedeviga loka historio priskribitaj supre (enkondukitaj en 1.1.0) ĉeestas en la nuna versio: ili estis forigitaj erare en pli frua purigado kaj reimplementitaj kun la sama konduto kaj novaj testoj (`tests/fff-r8.test.mjs`). La interfaco (inkluzive de la priskriboj de la modeloj) disponeblas en 8 lingvoj, inkluzive de la hungara.
- **1.1.0 — 2026-10-14:** loka kontrolo de personaj datenoj antaŭ sendo (`FFF.pii`), indikilo "kio foriras", nedeviga serĉebla loka historio (`FFF.search`), ĉifrita kopio `.fff.json` (`FFF.bundle`), travidebla etikedo; testoj en `tests/fff-r8.test.mjs`.
- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la apo
- **11 oktobro 2026 (rondo 7)** — en la panelo de API-ŝlosiloj la sekureca noto ne plu montras la laŭvortan `<strong>NOT</strong>` (la HTML-etikedoj estis forigitaj el la teksto en la 7 lingvoj); la kaplinio "🤖 AI Models" en la flanka panelo kaj la insignoj "N models (cache/live)" nun estas tradukataj kiam la lingvo ŝanĝiĝas; la specifaj etikedoj de la modeloj ("Plej rapida", "Rezonado", "Programado" ktp.) estas tradukitaj al EN/FR/IT/ES/PT/DE; la gvidiloj de la provizantoj en Agordoj aperas en la angla (ne en la rumana) en la ne-RO lingvoj; la CSP konservas la rekalkulitan haŝon. La juraj tekstoj ne estis modifitaj. 0 eraroj, axe 0 malrespektoj ĉe 1280×800 kaj 360×740.
- **11 oktobro 2026 (dua interveno)** — la 112 enliniaj `on*`-atributoj (85 apartaj traktiloj) estis anstataŭitaj per delegita dispeĉero ĉe la nivelo de `body`, kaj la CSP ne plu havas `'unsafe-inline'` en `script-src` (`sha256`-haŝo); la konduta egaleco estis aŭtomate kontrolita en 12 statoj de la apo (pli ol 6 800 eventoj lanĉitaj en la malnova kaj la nova versio, samaj alvokoj kaj argumentoj, 0 diferencoj) kaj kun aktiva CSP (0 eraroj, 0 malrespektoj). La modelkatalogo nun estas rekonstruata kiam la lingvo ŝanĝiĝas (la etikedoj "funkcias en la retumilo", "Loka en retumilo", la rezonaj grupoj ne plu restas en la malnova lingvo), la gvidiloj de la provizantoj en Agordoj havas anglan tradukon (en la aliaj lingvoj ili restas rumanaj), la etikedo kaj la aria-etikedoj de la subtena fenestraĵo estas tradukitaj en la 7 lingvojn, kaj la proponoj de provaj kreditoj en la gvidiloj de OpenAI/Anthropic estas formulitaj kiel variabloj ("kontrolu la retejon"), ne kiel promesoj.
- **11 oktobro 2026** — la bonvena ekrano estas regenerata kiam la lingvo ŝanĝiĝas (antaŭe ĝi restis rumana en angla/franca ktp. interfaco); la rubando ne plu listigas putreblajn modelojn (GPT-4, Llama 70B, DeepSeek R1…); la gvidilo pri DuckDuckGo estas datita kaj portas averton pri retiritaj modeloj; datita noto en "Esplori" pri ŝanĝo de senpagaj planoj; klara mesaĝo "vi estas senreta" (7 lingvoj) anstataŭ reta eraro kiam vi elektas modelon, kiu bezonas interreton; je 360 px ne plu estas horizontalaj superfluoj (supra breto, paĝo Jura).
- Alirebleco: la enhavo estas en `main` (inkluzive de la paĝo Jura), vide kaŝita kaplinio `h1`, ripardita ordo de kaplinioj, la subtena fenestraĵo havas la rolon `complementary`; axe-core: 0 malrespektoj ĉe 1280×800 kaj 360×740 en la paĝoj Ĉato, Esplori, Konsiloj kaj Jura. La 113 enliniaj atributoj `onclick`/`onchange` restis (la CSP permesas `'unsafe-inline'`; ilia refaktorado estus riska sen ampleksaj regresaj testoj). La apo ne havas versionumeron.
