# AI Liber — Intellegentia artificialis omnibus

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.4.4 · **Ultima renovatio:** 22 Novembris 2026

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Status:** stabilis (2.2.0). Cryptographia clavium API per tesseram arbitraria nova est et **a tertia parte non recognita est**.

**Sine retia:** ex parte. Interfacies et bibliothecae adiunctae post primam visitationem sine retia onerantur (service worker); omne responsum colloquii nexum retis cum provisore electo requirit, exceptis servis localibus Ollama / LM Studio et exemplari WebLLM postquam delatum est.

Collocutionem habe cum exemplaribus intellegentiae artificialis gratuitis vel cum clavibus API tuis, et insuper ducem optimarum IA gratuitarum, in uno tantum fasciculo HTML.

**Applicatio viva:** https://chiuta.github.io/AI-Liber/

![Imago tabulae](screenshot.en.png)

## Quid sit

AI Liber est applicatio unius fasciculi (`index.html`) quae unam interfaciem colloquii praebet pluribus provisoribus exemplarium linguae: servitia gratuita sine ratione (exempli gratia Pollinations, DuckDuckGo AI Chat, AI Horde), servitia cum clave API tua (OpenAI, Anthropic, Gemini, Groq, Mistral, OpenRouter, Perplexity), servos locales (Ollama, LM Studio) et exemplar in navigatro ipso per WebLLM actum. Includit etiam partem cum catalogo IA gratuitarum, quaestionarium et ideas iussorum (prompts).

## Facultates

- Colloquium cum selectore exemplaris/provisoris, missio per pulsatorium "➤ Mitte", interruptio petitionis in cursu.
- Taenia formandi Markdown (crassum, cursivum, transversum, codex, index, citatio, tabula, etc.).
- Tabula "Claves API configura" pro provisoribus qui clavem requirunt; claves localiter servantur, per AES-GCM obscuratae (applicatio aperte monet hoc non esse cryptographiam validam).
- Pulsatorium "Exemplaria inspice et renova" ad indicem exemplarium recreandum.
- Auxilium pro servis localibus Ollama (`localhost:11434`) et LM Studio (`localhost:1234`) et pro exemplari locali in navigatro (WebLLM).
- Catalogus "Optimae IA gratuitae", per categoriam filtrabilis (Colloquium, Investigatio, Imagines, Video IA, Media, Codex, Scriptio, Efficacitas, Creatio) et per "Sine ratione" / "Locale (navigatrum)".
- Tabula inferior cum "⚡ Ideae celeres" (iussa), "🧠 Quaestionarium IA" et "⌨️ Compendia".
- Interfacies octo linguis: Romanica, Anglica, Francogallica, Germanica, Hispanica, Lusitana, Italica, Hungarica.
- Textus de secreto (GDPR), condiciones et notitiae de crustulis/memoria locali, in unaquaque lingua.

## Facultates secreti (inde a 1.1.0)

- **Inspectio localis datorum personalium ante missionem** (`FFF.pii`): cum nuntius ad servitium externum (Pollinations, DuckDuckGo, AI Horde, servitia cum clave API) mittendus est, applicatio localiter quaerit inscriptiones epistularum electronicarum, numeros telephonicos, IBAN (mod 97), CNP (nota probationis), tesseras (Luhn), inscriptiones IP, claves/signa. Si quid invenit, nihil mittit donec elegeris: "Occulta res notatas et perge", "Perge sine occultatione" vel "Aboli" (textus in campo manet). Ex margine laterali exstingui potest (electio servatur). Pro exemplaribus localibus (WebLLM, Ollama, LM Studio) dialogus non ostenditur, quia textus ex computatro non exit.
- **Index "Quid hoc instrumentum relinquat"** iuxta selectorem exemplaris: "Locale: nuntii in navigatro manent" (WebLLM), "Locale: nuntii ad servum in hoc computatro tantum eunt" (Ollama/LM Studio) vel "Nuntii ad <host> eunt" (servitia externa). Pro WebLLM, index declarat fasciculos exemplaris primo usu e rete deferri, sed textum tuum non exire.
- **Historia colloquiorum localis arbitraria (praestituto exstincta):** si "Serva colloquia in hoc instrumento" notaveris, colloquia in `localStorage` servantur (claves `ai-liber.conv`, `ai-liber.hist`), cum datis personalibus occultatis, si vis (pulsatorium "Quaere data personalia in historia"). Tabula "🗂 Historia localis" habet quaestionem localem secundum sensum (`FFF.search`: BM25, signa diacritica, formae propinquae, fragmenta illustrata), colloquium in conloquio resumendum, deletionem per colloquium, exportationem in Markdown.
- **Exemplar historiae cryptographatum** per titulum perspicuitatis (Exporta cryptographatum, tessera). Claves API et arcanum sessionis **non** in exemplari includuntur (experimento probatum).

### Fines
- Detectio datorum personalium heuristica est (nomina propria et inscriptiones fiduciam humilem habent). Absentiam datorum sensibilium non spondet.
- Occultatio ad textum in campo nuntii pertinet, non ad fasciculos iam in colloquium impositos.
- Historia modum magnitudinis habet; cum is excessus est, colloquia vetustissima removentur (cum nuntio).

**Instrumentarium FFF.** Ex `fff-kit` (in `index.html` insertum, sine rete) moduli `core, label, bundle, pii, search` adhibentur: titulus perspicuitatis (preme versionem in pede), exportatio/importatio/deletio `.fff.json` cum cryptographia arbitraria AES-GCM + PBKDF2, detectio localis datorum personalium et quaestio localis BM25. Norma CSP **non est mutata** ab versione priore, praeter `sha256` hashes scriptorum insertorum (novi stili in `<style>` sunt, sub `style-src 'unsafe-inline'` iam praesenti comprehensi; nullus novus hospes additus est). Translationes novorum textuum in fr/it/es/pt/hu/de automaticae sunt et **a locutoribus nativis non recognitae**. Detectio datorum personalium heuristica est: praeterire vel falso notare potest; tuam ipsius inspectionem non supplet.

## Dux usus

1. Aperi applicationem et linguam ex selectore linguarum elige (Romanica, Anglica, Français, Deutsch, Español, Português, Italiano, Magyar).
2. Exemplar ex indice elige. Exemplaria "Sine ratione" notata clavem non requirunt.
3. Pro provisore cum clave: preme "⚙️ Claves API configura", clavem provisoris desiderati inscribe et fenestram claude.
4. Nuntium in campo textus scribe et preme Enter vel "➤ Mitte". Shift+Enter novam lineam inserit.
5. Formatio: Ctrl+B (crassum), Ctrl+I (cursivum), Ctrl+Z (revoca); Esc fenestras claudit; ↑↓ per indicem exemplarium navigant.
6. Pro exemplaribus localibus: Ollama cum `OLLAMA_ORIGINS=* ollama serve` incipe vel servum LM Studio in porta 1234, deinde exemplar locale elige.
7. Utere "⚡ Ideae celeres", "🧠 Quaestionarium IA" vel parte "Optimae IA gratuitae" ad inspirationem et ad servitia detegenda.
8. Ad data delenda, optionibus in fenestra secreti descriptis utere vel data situs in navigatro purga.

## Secretum et rete

Applicatio **stricte sine rete non est**: colloquium tantum servitia a te electa contactu operatur.

- **Perseverantia clavium API:** claves cryptographantur (AES-GCM) arcano fortuito in `sessionStorage` servato; in usu reonerationem eiusdem tabulae superant, sed **non novam tabulam neque navigatri restitutionem** (arcanum perditur, claves cryptographatae in `localStorage` illegibiles manent), itaque denuo inscribendae sunt. Experimento probatum (reoneratio: clavis manet; nova tabula: vacua).
- **Memoria localis (localStorage):** lingua (`ai-liber.lang`), claves API obscuratae (`ai-liber.aik.enc_*`, `ai-liber.aik.*`) cum sale (`ai-liber.ksalt`), index localis exemplarium quae errorem 404 reddiderunt (`ai-liber.404`), electio interfaciei (`ai-liber.sbw`), optio indicis exemplarium sponte renovandi (`ai-liber.pollauto`, tantum si eam notaveris). In `sessionStorage`: arcanum sessionis (`ailib_ssec`). Item: electio inspectionis datorum personalium (`ai-liber.piiguard`) et, tantum si optionem notaveris, historia localis (`ai-liber.hist`, `ai-liber.conv`).
- **In onerando pagina:** nulla petitio automatica ad Pollinations mittitur. Index vivus exemplarium (`https://text.pollinations.ai/models`) petitur tantum si premis "Exemplaria Pollinations rursus onera" / "Exemplaria inspice et renova" vel in margine laterali aperte notas "Indicem in initio sponte renova" (arbitrarium, praestituto exstinctum; electio in `ai-liber.pollauto` servatur). Interim catalogus localis in pagina adhibetur. Cum responsum formulas (`$…$`) continet, KaTeX ex `vendor/` oneratur (eadem origo, cum inspectione integritatis SRI).
- **Hospites tertii contacti, tantum post actionem tuam (missio nuntii, reoneratio indicis, activatio WebLLM):** `text.pollinations.ai`, `auth.pollinations.ai` (Pollinations); `duckduckgo.com` (DuckDuckGo AI Chat); `aihorde.net` (AI Horde); `api.openai.com`, `api.anthropic.com`, `generativelanguage.googleapis.com`, `api.perplexity.ai` et API aliorum provisorum, tantum si clavem respectivam adhibes; `raw.githubusercontent.com/mlc-ai/binary-mlc-llm-libs/00fe7a40e57e5e8eb9fef87526a4bf28ad5846c0/` (bibliotheca exemplaris `.wasm`, commit fixus, a WebLLM per SHA-256 SRI probata; tantum cum exemplar in navigatro activas) et `huggingface.co/mlc-ai/` (+ `*.huggingface.co`, `*.hf.co`) pro ponderibus, quae hash fixum non habent. WebLLM ipse (`@mlc-ai/web-llm@0.2.84`) in `vendor/` est, non in CDN.
- Nuntii tui ad provisorem electum mittuntur; normae eius valent. Claves ad solum provisorem cui pertinent mittuntur.
- Fasciculi in colloquium impositi localiter in navigatro tractantur (`vendor/mammoth.browser.min.js` pro .docx, `vendor/pdfjs/` pro PDF), sed textus extractus una cum nuntio ad provisorem electum pervenit. Catalogi nexus externos continent (tantum navigatio, ad clicum).
- **CSP:** scriptum insertum tantum per hash `sha256` permittitur (nullum `'unsafe-inline'` in `script-src`); eventus UI a dispensatore delegato tractantur (`data-onclick`, `data-onchange`, `data-oninput`, `data-onkeydown` + `data-arg`), sine attributis `on*` insertis. **Post quamlibet scripti mutationem, hash in CSP meta recalcula.** `script-src` tantum `'self'` permittit (et hash insertum): WebLLM, KaTeX, pdf.js et mammoth ex `vendor/` onerantur; nullus hospes CDN permittitur. Vide `NOTICE.md`.
- Servi locales (`localhost`) tantum contactantur si eos eligis; a paginis HTTPS navigatrum vocationes ad `http://localhost` prohibere potest (contentum mixtum).

## Cryptographia clavium API per tesseram (inde a 2.1.0, arbitraria)

In fenestra "⚙️ Claves API" est tabella "Tutela per tesseram". **Praestituto exstincta**: claves prorsus ut antea operantur (AES-GCM obscuratae, arcanum in `sessionStorage`).

- Cum eam accendis, claves provisorum solutione indigentium quae in sessione nunc praesto sunt cryptographantur per **AES-256-GCM**, cum clave ex tessera tua derivata per **PBKDF2-SHA256, 600 000 iterationes et sal fortuitum 16 octetorum**, et in uno involucro in `ai-liber.aik.vault` servantur. Notae veteres tantum delentur postquam involucrum relectum et feliciter decryptatum est (migratio sine damno). "Tutelam exstingue" contrarium facit postquam tesseram confirmaveris.
- Applicatio tesseram in aperiendo petit (dialogum dimittere potes; claves tunc inaccessae manent) et claves deinde in memoria tantum tenentur. "Nunc claude" eas ex memoria removet.
- **Fines sinceri:** pars parva est et **a tertia parte non recognita**; tessera recuperari non potest (si eam oblivisceris, claves denuo inscribe); non tutatur contra scriptum malignum vel additamentum navigatri in pagina currens dum claves reseratae sunt; tessera brevis sine rete coniectari potest. Textus interfaciei tabellae Romanice et Anglice exstat (aliae linguae ad Anglicam recurrunt).
- Experimenta: `node tests/keyvault-core.test.mjs` (WebCrypto in Node: circuitus integer, tessera falsa, adulteratio, iterationes) et `node tests/keyvault-ui.test.mjs` (navigatrum sine capite: accende, reonera, resera, adde clavem, exstingue).
- Linguae: tabella et dialogi in omnibus 8 linguis interfaciei praesto sunt (RO et EN manu scripta; FR/IT/ES/PT/DE/HU sunt **translationes machinales, a locutoribus nativis non recognitae**). Experimentum: `node tests/keyvault-i18n.test.mjs`.

## AI Liber contra Nexus fără frontiere

Ambo sunt interfacies colloquii unius fasciculi et in parte "colloquium cum clave API tua" se superponunt; de industria separata servantur.

| | AI Liber | Nexus fără frontiere |
|---|---|---|
| Finis | Porta omnibus: exemplaria gratuita sine ratione, dux IA gratuitarum, quaestionarium, ideae iussorum | Instrumentum operis hominibus qui iam claves habent: agentes, fluxus graduum, agentes proprii |
| Servitia sine ratione / gratuita | Sic (Pollinations, DuckDuckGo, AI Horde) | Non: clavis (vel terminus localis) requiritur |
| Exemplar in navigatro (WebLLM) et Ollama / LM Studio locales | Sic | Termini locales tantum per "Custom" |
| Agentes et fluxus agentium | Non | Sic |
| Provisores | OpenAI, Anthropic, Gemini, Groq, Mistral, OpenRouter, Perplexity et alii | Anthropic, OpenAI, Google et "Custom" (cum OpenAI congruens) |

Vide etiam: https://chiuta.github.io/Nexus-fara-frontiere/

## Limitationes

Responsa IA errare possunt; applicatio sub campo nuntii monitum ostendit "IA errare potest. Pro notitiis medicis/iuridicis/oeconomicis — peritum consule" (in lingua interfaciei). Nuntii a provisoribus electis tractantur, secundum eorum normas.

## Usus localis / sine rete

`index.html` deferre et in navigatro aperi. Interfacies, catalogus, quaestionarium et duces sine interrete operantur; pro omni responso colloquii nexus cum provisore electo (vel servo locali Ollama/LM Studio in computatro tuo currenti) requiritur.

## Licentia

MIT — vide fasciculum LICENSE

## Recognitio

Recognitio: 2026-10-10 (circuitus secundus: 2026-10-11) — `fetchPollModels()` nunc arbitrarium est (iam non in initio nec in `visibilitychange` sine consensu tuo currit); nuntius in interfacie de clavibus aperte dicit eas tantum per sessionem tabulae durare; KaTeX ex cdn.jsdelivr.net (index.html:~7063). Reddita Markdown responsorum IA contra XSS tuta est (experimento probata cum `<img onerror>`, `javascript:`, attributis in href iniectis, formulis). Correctiones contrastus et foci.

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf. Applicatio in spiritu motus trade-free TROM (trom.tf) offertur; auxilium voluntarium arbitrarium est.

## Summarium

AI Liber est interfacies colloquii HTML unius fasciculi pro servitiis IA gratuitis sine ratione, API cum clave propria, servis localibus Ollama/LM Studio et exemplari WebLLM in navigatro, et insuper index instrumentorum IA gratuitorum, quaestionarium et ideae iussorum. 8 linguae interfaciei. Claves in localStorage servantur (AES-GCM obscuratae, non cryptographia valida). Colloquium aditum interretis ad provisorem electum requirit. Licentia MIT.

## Fontes die 02.11.2026 probati
- Anthropic (https://platform.claude.com/docs/en/about-claude/models/overview et .../model-deprecations): `claude-sonnet-4-20250514` retractum (15 Iunii 2026) -> `claude-sonnet-5-5`; `claude-opus-4-6` -> `claude-opus-5-5`; `claude-haiku-4-5-20251001` retentum (adhuc activum).
- OpenAI (https://developers.openai.com/api/docs/deprecations): `o1-mini` retractum die 27 Oct. 2025 -> `gpt-5.6-sol` (successor quem OpenAI pro o3-mini nominat); `gpt-4o` et `gpt-4o-mini` retenta (cessatio destinata ad diem 14 Ian. 2027).
- Google (https://ai.google.dev/gemini-api/docs/deprecations): `gemini-2.0-flash` cessavit (1 Iunii 2026) -> `gemini-3.6-flash`; `gemini-1.5-pro` non iam enumeratum -> `gemini-3.8-flash`.
- Groq (https://console.groq.com/docs/deprecations): `llama-3.3-70b-versatile` cessavit die 16 Aug. 2026 -> `openai/gpt-oss-120b`; `mixtral-8x7b-32768` cessavit die 20 Mart. 2025 -> `qwen/qwen3.8-27b`.
- Perplexity: `llama-3.1-sonar-large-128k-online` intermissum -> `sonar-pro` (https://community.perplexity.ai/t/seeking-alternatives-for-llama-3-1-sonar-large-128k-online-after-february-22-2025/104).
- DuckDuckGo AI Chat: index exemplarium gratuitorum ex https://duckduckgo.com/duckduckgo-help-pages/duckai/chat-models (textus in applicatione renovatus); identificatores API DuckDuckGo in applicatione fixi probari non possunt et immutati relicti sunt.
- Index instrumentorum: Tome remotum (productum clausum die 30 Apr. 2025); Ollama -> https://ollama.com; ChatGPT gratuitum = exemplar GPT Luna (Engadget, Augusto 2026); Meta AI cum Muse Spark operatur; Playground: 10 imagines singulis 3 horis, dominium playground.com.
- Non probata: identificatores ":free" OpenRouter, catalogus et limites Pollinations (fontes inter se repugnant), plurimae aliae notae indicis.

## Fontes die 11.10.2026 probati
- DuckDuckGo AI Chat (duck.ai), exemplaria gratuita sine ratione: TechRadar, "Duck.ai by DuckDuckGo review", 13 Iulii 2026 (https://techradar.com/pro/duck-ai-review): Claude 4.5 Haiku, GPT-4o mini, GPT-5 mini, gpt-oss-120b, Llama 4 Scout, Mistral Small 3 24B. Exemplaria in applicatione pro DuckDuckGo fixa (Claude 3 Haiku, Llama 3.1 70B, Mixtral 8x7B, o3-mini) retracta esse possunt; identificatores API DuckDuckGo sine rete probari non possunt et mutati non sunt (applicatio habet "Exemplaria inspice et renova" et indicem exemplarium quae 404 reddunt).
- Pollinations (textus, sine clave, ~1 petitio/15 s anonyme, clavis gratuita arbitraria): https://free-llm.com/provider/pollinations-ai (pagina mense Octobri 2026 renovata).
- Textus iuridici (versio "v1.0 · 12 Aprilis 2026") hoc circuitu non sunt mutati; eorum dies auctoris decisio est et non mutatus est.

## Historia / Index mutationum

### 2.0.0 — 2026-10-26
- Novum **Laboratorium exemplarium** (🧪 in margine laterali et taenia superiore): eandem quaestionem pluribus exemplaribus alterum post alterum mitte et tempus ad primum signum, tempus totum, litteras/s et (Chrome tantum) mutationem acervi JS in hoc instrumento mensuratam compara; ratio secreti per exemplar (in navigatro manet / servus tuus localis tantum / qui hospes externus), tabularium locale cum medianis per exemplar et responsis a te praelatis, exportatio JSON/CSV. Idem consensus pro servitiis externis sine clave et eadem inspectio datorum personalium ac in colloquio valent. Non mensuratum: memoria GPU/RAM exemplaris (navigatra eam non patefaciunt).

### 1.4.9 — 2026-10-23
- Claves memoriae nunc praefixum applicationis gerunt (`ai-liber.*`); data exstantia (lingua, historia, claves API cryptographatae, sal) in initio sponte migrantur, et exemplaria vetera `.fff.json` adhuc importari possunt.
- fff-kit 1.2.0: memoria sine praefixo correcta
- Iussa celeria: categoria "Efficacitas" deficiens Francogallice, Germanice, Hispanice, Lusitane et Italice addita est (paritas linguarum).

### 1.4.7 — 2026-10-22
- Onus bibliothecarum CDN non iam fidit: WebLLM 0.2.84 (et KaTeX 0.16.9) in `vendor/` sunt et ex eadem origine onerantur; bibliothecae exemplarium (`.wasm`) ex commit fixo `binary-mlc-llm-libs` veniunt et per SHA-256 SRI probantur (repudiatae si non congruunt). CSP iam non permittit `esm.run`, `cdn.jsdelivr.net` neque totum `raw.githubusercontent.com`.
- Identificatores exemplarium Gemma 2 nunc cum WebLLM 0.2.84 congruunt (`gemma-2-*-it-q4f16_1-MLC`). Novum `NOTICE.md`. Magnitudo addita: ~6,4 MB.

- 1.4.6 — 2026-10-22: fff-kit 1.1.4: fines tactus et magnitudo textus minima
- 1.4.5 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterationes, tutela contra clickjacking
- 1.4.4 — 2026-10-22: Dialogus consensus ante primum nuntium ad servitium externum sine clave (Pollinations, DuckDuckGo, AI Horde); confirmatio remotionis exemplaris dialogo in pagina utitur pro window.confirm; textus ≥ 12 px et capsulae selectionis maiores in telephono mobili.

- 1.4.3 — 2026-10-22: **correctio**: nomina AI Horde et exemplarium localium (LM Studio, Ollama) et tabella AI Horde in cratibus exploratoriis nunc linguam electam sequuntur.
- **1.4.2 (22 Octobris 2026):** Titulus paginae nunc linguam interfaciei sequitur; tituli indicis exemplarium et catalogus "Explora" in lingua servata in initio reaedificantur (antea post reonerationem Romanice manebant); textus dialogi inspectionis exemplarium translatus est.
- **1.4.1 — 2026-10-19:** inspectio datorum personalium ante missionem, index "quid exeat" et historia localis arbitraria supra descripta (in 1.1.0 introducta) in versione praesenti adsunt: errore in priore purgatione remota erant et cum eodem modo agendi et novis experimentis reimplementata sunt (`tests/fff-r8.test.mjs`). Interfacies (descriptionibus exemplarium inclusis) in 8 linguis praesto est, Hungarica inclusa.
- **1.1.0 — 2026-10-14:** inspectio localis datorum personalium ante missionem (`FFF.pii`), index "quid exeat", historia localis arbitraria quaerenda (`FFF.search`), exemplar cryptographatum `.fff.json` (`FFF.bundle`), titulus perspicuitatis; experimenta in `tests/fff-r8.test.mjs`.
- 1.0.0 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur
- **11 Octobris 2026 (circuitus 7)** — in tabula clavium API nota securitatis iam non `<strong>NOT</strong>` ad litteram ostendit (notae HTML e textu in 7 linguis remotae sunt); titulus "🤖 AI Models" in tabula laterali et insignia "N models (cache/live)" nunc cum lingua mutatur transferuntur; tituli specificationum exemplarium ("Celerrimum", "Ratiocinatio", "Programmatio", etc.) in EN/FR/IT/ES/PT/DE translati sunt; duces provisorum in Optionibus Anglice (non Romanice) in linguis non-RO apparent; CSP hash recalculatum servat. Textus iuridici non sunt mutati. 0 errores, axe 0 violationes in 1280×800 et 360×740.
- **11 Octobris 2026 (secunda interventio)** — 112 attributa `on*` inserta (85 tractatores distincti) dispensatore delegato in gradu `body` substituta sunt, et CSP iam non habet `'unsafe-inline'` in `script-src` (hash `sha256`); paritas modi agendi sponte probata est in 12 statibus applicationis (plus quam 6 800 eventus in versione vetere et nova missi, eaedem vocationes et argumenta, 0 differentiae) et cum CSP activa (0 errores, 0 violationes). Catalogus exemplarium nunc reaedificatur cum lingua mutatur (tituli "in navigatro currit", "Locale in navigatro", greges ratiocinationis iam in lingua vetere non manent), duces provisorum in Optionibus translationem Anglicam habent (in aliis linguis Romanice manent), titulus et aria-tituli instrumenti auxilii in 7 linguas translati sunt, et oblationes creditorum probationis in ducibus OpenAI/Anthropic ut variabiles formulatae sunt ("inspice situm"), non ut promissa.
- **11 Octobris 2026** — pagina salutationis cum lingua mutatur regeneratur (antea Romanice manebat in interfacie Anglica/Francogallica etc.); vexillum iam exemplaria caduca non enumerat (GPT-4, Llama 70B, DeepSeek R1…); dux DuckDuckGo datus est et monitum de exemplaribus retractis fert; nota data in "Explora" de mutatione consiliorum gratuitorum; nuntius clarus "extra rete es" (7 linguae) pro errore retis cum exemplar eligis quod interrete eget; in 360 px iam non sunt redundantiae horizontales (taenia superior, pagina Iuridica).
- Accessibilitas: contentum in `main` est (pagina Iuridica inclusa), titulus `h1` visu occultus, ordo titulorum correctus, instrumentum auxilii munus `complementary` habet; axe-core: 0 violationes in 1280×800 et 360×740 in paginis Colloquium, Explora, Consilia et Iuridica. 113 attributa `onclick`/`onchange` inserta manserunt (CSP `'unsafe-inline'` permittit; eorum refactio sine experimentis regressionis amplis periculosa esset). Applicatio numerum versionis non habet.
