# AI Liber — Inteligjencë artificiale për të gjithë

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.4.4 · **Përditësuar së fundi:** 2026-11-22

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Statusi:** i qëndrueshëm (2.2.0). Enkriptimi opsional me fjalëkalim i çelësave API është i ri dhe **nuk është audituar nga një palë e tretë**.

**Jashtë linje:** pjesërisht. Ndërfaqja dhe bibliotekat e përfshira ngarkohen jashtë linje pas vizitës së parë (service worker); çdo përgjigje e bisedës kërkon lidhje me ofruesin e zgjedhur, përveç serverëve lokalë Ollama / LM Studio dhe modelit WebLLM sapo të shkarkohet.

Bisedoni me modele të inteligjencës artificiale falas ose me çelësat tuaj API, plus një udhëzues për AI-të falas më të mira, në një skedar të vetëm HTML.

**Aplikacioni live:** https://chiuta.github.io/AI-Liber/

![Screenshot](screenshot.en.png)

## Çfarë është

AI Liber është një aplikacion me një skedar të vetëm (`index.html`) që ofron një ndërfaqe të vetme bisede për disa ofrues modelesh gjuhësore: shërbime falas pa llogari (për shembull Pollinations, DuckDuckGo AI Chat, AI Horde), shërbime me çelësin tuaj API (OpenAI, Anthropic, Gemini, Groq, Mistral, OpenRouter, Perplexity), serverë lokalë (Ollama, LM Studio) dhe një model që ekzekutohet drejtpërdrejt në shfletues përmes WebLLM. Përfshin gjithashtu një seksion me katalog të AI-ve falas, një kuiz dhe ide për prompte.

## Veçoritë

- Bisedë me përzgjedhës modeli/ofruesi, dërgim me butonin "➤ Send", ndalim i një kërkese në vazhdim.
- Një shirit formatimi Markdown (trash, kursiv, i hequr vijë, kod, listë, citim, tabelë etj.).
- Një panel "Configure API keys" për ofruesit që kërkojnë çelës; çelësat ruhen lokalisht, të errësuar me AES-GCM (aplikacioni paralajmëron shprehimisht se ky nuk është enkriptim i fortë).
- Një buton "Check & update models" për të rifreskuar listën e modeleve.
- Mbështetje për serverët lokalë Ollama (`localhost:11434`) dhe LM Studio (`localhost:1234`) dhe për një model lokal në shfletues (WebLLM).
- Një katalog "Best free AIs", i filtrueshëm sipas kategorisë (Chat, Research, Images, AI Video, Media, Code, Writing, Productivity, Creative) dhe sipas "No account" / "Local (browser)".
- Një panel i poshtëm me "⚡ Quick ideas" (prompte), "🧠 AI Quiz" dhe "⌨️ Shortcuts".
- Ndërfaqe në 8 gjuhë: rumanisht, anglisht, frëngjisht, gjermanisht, spanjisht, portugalisht, italisht, hungarisht.
- Tekste privatësie (GDPR), kushte dhe informacion mbi cookie-t/ruajtjen lokale, në çdo gjuhë.

## Veçoritë e privatësisë (që nga 1.1.0)

- **Kontroll lokal për të dhëna personale para dërgimit** (`FFF.pii`): kur mesazhi është gati të shkojë te një shërbim i jashtëm (Pollinations, DuckDuckGo, AI Horde, shërbime me çelës API), aplikacioni kërkon lokalisht email-e, numra telefoni, IBAN-e (mod 97), CNP-e (shifra e kontrollit), karta (Luhn), IP-e, çelësa/tokenë. Nëse gjen diçka, nuk dërgon asgjë derisa të zgjidhni: "Mask the ticked items and continue", "Continue without masking" ose "Cancel" (teksti mbetet në fushë). Mund të çaktivizohet nga shiriti anësor (preferenca ruhet). Për modelet lokale (WebLLM, Ollama, LM Studio) dialogu nuk shfaqet, sepse teksti nuk largohet nga kompjuteri.
- **Treguesi "What leaves this device"** pranë përzgjedhësit të modelit: "Local: messages stay in the browser" (WebLLM), "Local: messages go only to the server on this computer" (Ollama/LM Studio) ose "Messages go to <host>" (shërbime të jashtme). Për WebLLM, treguesi specifikon se skedarët e modelit shkarkohen nga rrjeti në përdorimin e parë, por teksti juaj nuk largohet.
- **Histori opsionale lokale e bisedave (e çaktivizuar si parazgjedhje):** nëse shënoni "Save conversations on this device", bisedat ruhen në `localStorage` (çelësat `ai-liber.conv`, `ai-liber.hist`), me të dhënat personale të maskuara nëse dëshironi (butoni "Search for personal data in the history"). Paneli "🗂 Local history" ka kërkim lokal sipas kuptimit (`FFF.search`: BM25, diakritikë, forma të afërta, fragmente të theksuara), rinisje të një bisede në chat, fshirje për çdo bisedë, eksport Markdown.
- **Kopje e enkriptuar e historisë** përmes etiketës së transparencës (Export encrypted, password). Çelësat API dhe sekreti i sesionit **nuk** përfshihen në kopje (verifikuar në një test).

### Kufizime
- Zbulimi i të dhënave personale është heuristik (emrat e përveçëm dhe adresat kanë besueshmëri të ulët). Nuk garanton mungesën e të dhënave të ndjeshme.
- Maskimi vlen për tekstin në fushën e mesazhit, jo për skedarët e ngarkuar tashmë në chat.
- Historia ka një kufi madhësie; kur tejkalohet, bisedat më të vjetra hiqen (me një mesazh).

**Kiti FFF.** Nga `fff-kit` (ngjitur në `index.html`, pa rrjet) përdoren modulet `core, label, bundle, pii, search`: etiketa e transparencës (shtypni versionin në fund të faqes), eksport/import/fshirje `.fff.json` me enkriptim opsional AES-GCM + PBKDF2, zbulim lokal i të dhënave personale dhe kërkim lokal BM25. Politika CSP **nuk është ndryshuar** nga versioni i mëparshëm, përveç hasheve `sha256` të skripteve inline (stilet e reja janë në `<style>`, të mbuluara nga `style-src 'unsafe-inline'` që ekzistonte tashmë; nuk u shtua asnjë host i ri). Përkthimet e teksteve të reja në fr/it/es/pt/hu/de janë automatike dhe **nuk janë verifikuar nga folës amtarë**. Zbulimi i të dhënave personale është heuristik: mund të humbasë ose të shënojë gabimisht; nuk zëvendëson kontrollin tuaj.

## Udhëzuesi i përdoruesit

1. Hapni aplikacionin dhe zgjidhni gjuhën nga përzgjedhësi i gjuhës (Română, English, Français, Deutsch, Español, Português, Italiano, Magyar).
2. Zgjidhni një model nga lista. Modelet e shënuara "No account" nuk kërkojnë çelës.
3. Për një ofrues me çelës: shtypni "⚙️ Configure API keys", shkruani çelësin për ofruesin që dëshironi dhe mbyllni dritaren.
4. Shkruani mesazhin në fushën e tekstit dhe shtypni Enter ose "➤ Send". Shift+Enter fut një rresht të ri.
5. Formatimi: Ctrl+B (trash), Ctrl+I (kursiv), Ctrl+Z (zhbëj); Esc mbyll dritaret; ↑↓ lëvizin në listën e modeleve.
6. Për modelet lokale: nisni Ollama me `OLLAMA_ORIGINS=* ollama serve` ose serverin LM Studio në portën 1234, pastaj zgjidhni modelin lokal.
7. Përdorni "⚡ Quick ideas", "🧠 AI Quiz" ose seksionin "Best free AIs" për frymëzim dhe për të zbuluar shërbime.
8. Për të fshirë të dhënat, përdorni opsionet e përshkruara në dritaren e privatësisë ose pastroni të dhënat e faqes në shfletues.

## Privatësia dhe rrjeti

Aplikacioni **nuk është rreptësisht jashtë linje**: biseda funksionon vetëm duke kontaktuar shërbimet që zgjidhni.

- **Qëndrueshmëria e çelësave API:** çelësat enkriptohen (AES-GCM) me një sekret të rastësishëm të ruajtur në `sessionStorage`; praktikisht mbijetojnë ringarkimit të të njëjtës skedë, por **jo një skede të re ose rinisjes së shfletuesit** (sekreti humbet, çelësat e enkriptuar mbeten të palexueshëm në `localStorage`), prandaj duhen futur përsëri. Verifikuar me test (ringarkim: çelësi mbetet; skedë e re: bosh).
- **Ruajtja lokale (localStorage):** gjuha (`ai-liber.lang`), çelësat API të errësuar (`ai-liber.aik.enc_*`, `ai-liber.aik.*`) me një kripë (`ai-liber.ksalt`), një listë lokale e modeleve që ktheu gabim 404 (`ai-liber.404`), një preferencë e ndërfaqes (`ai-liber.sbw`), opsioni për përditësim automatik të listës së modeleve (`ai-liber.pollauto`, vetëm nëse e shënoni). Në `sessionStorage`: një sekret sesioni (`ailib_ssec`). Gjithashtu: preferenca e kontrollit të të dhënave personale (`ai-liber.piiguard`) dhe, vetëm nëse shënoni opsionin, historia lokale (`ai-liber.hist`, `ai-liber.conv`).
- **Gjatë ngarkimit të faqes:** nuk dërgohet asnjë kërkesë automatike te Pollinations. Lista live e modeleve (`https://text.pollinations.ai/models`) kërkohet vetëm nëse shtypni "Reload Pollinations models" / "Check & update models" ose shënoni shprehimisht, në shiritin anësor, "Automatically update the list at startup" (opt-in, e çaktivizuar si parazgjedhje; preferenca ruhet në `ai-liber.pollauto`). Deri atëherë përdoret katalogu lokal në faqe. Kur një përgjigje përmban formula (`$…$`), KaTeX ngarkohet nga `vendor/` (e njëjta origjinë, me kontroll integriteti SRI).
- **Hostet e palëve të treta që kontaktohen, vetëm pas një veprimi tuajin (dërgim mesazhi, ringarkim i listës, aktivizim i WebLLM):** `text.pollinations.ai`, `auth.pollinations.ai` (Pollinations); `duckduckgo.com` (DuckDuckGo AI Chat); `aihorde.net` (AI Horde); `api.openai.com`, `api.anthropic.com`, `generativelanguage.googleapis.com`, `api.perplexity.ai` dhe API-të e ofruesve të tjerë, vetëm nëse përdorni çelësin përkatës; `raw.githubusercontent.com/mlc-ai/binary-mlc-llm-libs/00fe7a40e57e5e8eb9fef87526a4bf28ad5846c0/` (biblioteka e modelit `.wasm`, commit i fiksuar, verifikuar nga WebLLM me SHA-256 SRI; vetëm kur aktivizoni modelin në shfletues) dhe `huggingface.co/mlc-ai/` (+ `*.huggingface.co`, `*.hf.co`) për peshat, të cilat nuk kanë hash të fiksuar. Vetë WebLLM (`@mlc-ai/web-llm@0.2.84`) është në `vendor/`, jo në një CDN.
- Mesazhet tuaja dërgohen te ofruesi i zgjedhur; zbatohen politikat e tij. Çelësat dërgohen vetëm te ofruesi të cilit i përkasin.
- Skedarët e ngarkuar në chat përpunohen lokalisht në shfletues (`vendor/mammoth.browser.min.js` për .docx, `vendor/pdfjs/` për PDF), por teksti i nxjerrë arrin te ofruesi i zgjedhur së bashku me mesazhin. Katalogët përmbajnë lidhje të jashtme (vetëm navigim, me klikim).
- **CSP:** skripti inline lejohet vetëm me hash `sha256` (pa `'unsafe-inline'` në `script-src`); ngjarjet e UI trajtohen nga një dispeçer i deleguar (`data-onclick`, `data-onchange`, `data-oninput`, `data-onkeydown` + `data-arg`), pa atribute inline `on*`. **Pas çdo ndryshimi të skriptit, rillogaritni hashin në meta-n e CSP.** `script-src` lejon vetëm `'self'` (plus hashin inline): WebLLM, KaTeX, pdf.js dhe mammoth ngarkohen nga `vendor/`; nuk lejohet asnjë host CDN. Shihni `NOTICE.md`.
- Serverët lokalë (`localhost`) kontaktohen vetëm nëse i zgjidhni; nga faqet HTTPS shfletuesi mund të bllokojë thirrjet te `http://localhost` (mixed content).

## Enkriptimi i çelësave API me fjalëkalim (që nga 2.1.0, opsional)

Në dritaren "⚙️ API keys" ka një kartë "Password protection". **E çaktivizuar si parazgjedhje**: çelësat vazhdojnë të funksionojnë saktësisht si më parë (të errësuar me AES-GCM, sekreti në `sessionStorage`).

- Kur e aktivizoni, çelësat e ofruesve me pagesë që janë aktualisht të disponueshëm në sesion enkriptohen me **AES-256-GCM**, me një çelës të nxjerrë nga fjalëkalimi juaj përmes **PBKDF2-SHA256, 600 000 iteracionesh dhe një kripe të rastësishme 16-bajtëshe**, dhe ruhen si një zarf i vetëm në `ai-liber.aik.vault`. Hyrjet e vjetra fshihen vetëm pasi zarfi është lexuar dhe dekriptuar me sukses (migrim pa humbje). "Turn off protection" bën të kundërtën pasi të konfirmoni fjalëkalimin.
- Aplikacioni kërkon fjalëkalimin kur hapet (mund ta mbyllni dialogun; çelësat atëherë mbeten të padisponueshëm) dhe çelësat mbahen më pas vetëm në memorie. "Lock now" i heq nga memoria.
- **Kufizime të sinqerta:** komponenti është i vogël dhe **nuk është audituar nga një palë e tretë**; fjalëkalimi nuk mund të rikuperohet (nëse e harroni, futni çelësat përsëri); nuk mbron nga një skript keqdashës ose zgjerim shfletuesi që ekzekutohet në faqe ndërsa çelësat janë të shkyçur; një fjalëkalim i shkurtër mund të hamendësohet jashtë linje. Teksti i ndërfaqes së kartës ekziston në rumanisht dhe anglisht (gjuhët e tjera kalojnë te anglishtja).
- Teste: `node tests/keyvault-core.test.mjs` (WebCrypto në Node: round trip, fjalëkalim i gabuar, ndërhyrje, iteracione) dhe `node tests/keyvault-ui.test.mjs` (shfletues headless: aktivizim, ringarkim, shkyçje, shtim çelësi, çaktivizim).
- Gjuhët: karta dhe dialogët janë të disponueshme në të 8 gjuhët e ndërfaqes (RO dhe EN të shkruara me dorë; FR/IT/ES/PT/DE/HU janë **përkthime makinerike, të paverifikuara nga folës amtarë**). Test: `node tests/keyvault-i18n.test.mjs`.

## AI Liber kundrejt Nexus fără frontiere

Të dyja janë ndërfaqe bisede me një skedar të vetëm dhe përputhen në pjesën "bisedë me çelësin tuaj API"; mbahen të ndara qëllimisht.

| | AI Liber | Nexus fără frontiere |
|---|---|---|
| Qëllimi | Një portë për të gjithë: modele falas pa llogari, udhëzues për AI falas, kuiz, ide për prompte | Një mjet pune për njerëz që kanë tashmë çelësa: agjentë, rrjedha hapash, agjentë të vetë |
| Shërbime pa llogari / falas | Po (Pollinations, DuckDuckGo, AI Horde) | Jo: kërkohet një çelës (ose një endpoint lokal) |
| Model në shfletues (WebLLM) dhe Ollama / LM Studio lokal | Po | Endpoint-e lokale vetëm përmes "Custom" |
| Agjentë dhe rrjedha agjentësh | Jo | Po |
| Ofruesit | OpenAI, Anthropic, Gemini, Groq, Mistral, OpenRouter, Perplexity dhe të tjerë | Anthropic, OpenAI, Google dhe "Custom" (e përputhshme me OpenAI) |

Shihni gjithashtu: https://chiuta.github.io/Nexus-fara-frontiere/

## Kufizime

Përgjigjet e AI mund të jenë të gabuara; aplikacioni shfaq nën fushën e mesazhit paralajmërimin "AI can make mistakes. For medical/legal/financial info — consult a specialist" (në gjuhën e ndërfaqes). Mesazhet përpunohen nga ofruesit e zgjedhur, sipas politikave të tyre.

## Ekzekutimi lokal / jashtë linje

Shkarkoni `index.html` dhe hapeni në një shfletues. Ndërfaqja, katalogu, kuizi dhe udhëzuesit funksionojnë pa internet; për çdo përgjigje në bisedë keni nevojë për lidhje me ofruesin e zgjedhur (ose me një server lokal Ollama/LM Studio që ekzekutohet në kompjuterin tuaj).

## Licenca

MIT — shihni skedarin LICENSE

## Auditimi

Auditim: 2026-10-10 (raundi 2: 2026-10-11) — `fetchPollModels()` tani është opt-in (nuk ekzekutohet më në nisje ose në `visibilitychange` pa pëlqimin tuaj); mesazhi në ndërfaqe për çelësat thotë shprehimisht se zgjasin vetëm gjatë sesionit të skedës; KaTeX nga cdn.jsdelivr.net (index.html:~7063). Paraqitja Markdown e përgjigjeve të AI është e mbrojtur nga XSS (testuar me `<img onerror>`, `javascript:`, atribute të injektuara në href, formula). Korrigjime kontrasti dhe fokusi.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikacioni ofrohet në frymën e lëvizjes trade-free TROM (trom.tf); mbështetja vullnetare është opsionale.

## Përmbledhje

AI Liber është një ndërfaqe bisede HTML me një skedar të vetëm për shërbime AI falas pa llogari, API me çelësin tuaj, serverë lokalë Ollama/LM Studio dhe një model WebLLM në shfletues, plus një drejtori mjetesh AI falas, një kuiz dhe ide për prompte. 8 gjuhë ndërfaqeje. Çelësat ruhen në localStorage (të errësuar me AES-GCM, jo enkriptim i fortë). Biseda kërkon qasje në internet te ofruesi i zgjedhur. Licenca MIT.

## Burimet e verifikuara më 02.11.2026
- Anthropic (https://platform.claude.com/docs/en/about-claude/models/overview dhe .../model-deprecations): `claude-sonnet-4-20250514` u tërhoq (15 qershor 2026) -> `claude-sonnet-5-5`; `claude-opus-4-6` -> `claude-opus-5-5`; `claude-haiku-4-5-20251001` u mbajt (ende aktiv).
- OpenAI (https://developers.openai.com/api/docs/deprecations): `o1-mini` u tërhoq më 27 tetor 2025 -> `gpt-5.6-sol` (zëvendësimi që OpenAI emërton për o3-mini); `gpt-4o` dhe `gpt-4o-mini` u mbajtën (mbyllja e planifikuar për 14 janar 2027).
- Google (https://ai.google.dev/gemini-api/docs/deprecations): `gemini-2.0-flash` u mbyll (1 qershor 2026) -> `gemini-3.6-flash`; `gemini-1.5-pro` nuk renditet më -> `gemini-3.8-flash`.
- Groq (https://console.groq.com/docs/deprecations): `llama-3.3-70b-versatile` u mbyll më 16 gusht 2026 -> `openai/gpt-oss-120b`; `mixtral-8x7b-32768` u mbyll më 20 mars 2025 -> `qwen/qwen3.8-27b`.
- Perplexity: `llama-3.1-sonar-large-128k-online` u ndërpre -> `sonar-pro` (https://community.perplexity.ai/t/seeking-alternatives-for-llama-3-1-sonar-large-128k-online-after-february-22-2025/104).
- DuckDuckGo AI Chat: lista e modeleve falas nga https://duckduckgo.com/duckduckgo-help-pages/duckai/chat-models (teksti në aplikacion u përditësua); ID-të API të DuckDuckGo të koduara fort në aplikacion nuk mund të verifikohen dhe u lanë të pandryshuara.
- Drejtoria e mjeteve: Tome u hoq (produkti u mbyll më 30 prill 2025); Ollama -> https://ollama.com; ChatGPT falas = modeli GPT Luna (Engadget, gusht 2026); Meta AI përdor Muse Spark; Playground: 10 imazhe çdo 3 orë, domeni playground.com.
- Të paverifikuara: ID-të ":free" të OpenRouter, katalogu dhe kufijtë e Pollinations (burimet kundërshtojnë njëri-tjetrin), shumica e hyrjeve të tjera të drejtorisë.

## Burimet e verifikuara më 11.10.2026
- DuckDuckGo AI Chat (duck.ai), modele falas pa llogari: TechRadar, "Duck.ai by DuckDuckGo review", 13 korrik 2026 (https://techradar.com/pro/duck-ai-review): Claude 4.5 Haiku, GPT-4o mini, GPT-5 mini, gpt-oss-120b, Llama 4 Scout, Mistral Small 3 24B. Modelet e koduara fort në aplikacion për DuckDuckGo (Claude 3 Haiku, Llama 3.1 70B, Mixtral 8x7B, o3-mini) mund të jenë tërhequr; ID-të API të DuckDuckGo nuk mund të verifikohen pa rrjet dhe nuk u ndryshuan (aplikacioni ka "Check & update models" dhe listën e modeleve që kthejnë 404).
- Pollinations (tekst, pa çelës, ~1 kërkesë/15 s anonimisht, çelës falas opsional): https://free-llm.com/provider/pollinations-ai (faqja u përditësua në tetor 2026).
- Tekstet ligjore (versioni "v1.0 · 12 prill 2026") nuk u modifikuan në këtë raund; data e tyre është vendim i autorit dhe nuk u ndryshua.

## Historia / Ditari i ndryshimeve

### 2.0.0 — 2026-10-26
- **Model lab** i ri (🧪 në shiritin anësor dhe në shiritin e sipërm): dërgoni të njëjtën pyetje te disa modele njëri pas tjetrit dhe krahasoni kohën deri te tokeni i parë, kohën totale, karaktere/s dhe (vetëm Chrome) ndryshimin e JS-heap të matur në këtë pajisje; profil privatësie për çdo model (mbetet në shfletues / vetëm serveri juaj lokal / cili host i jashtëm), regjistër lokal me mediana për çdo model dhe përgjigjet tuaja të preferuara, eksport JSON/CSV. Zbatohen i njëjti pëlqim për shërbimet e jashtme pa çelës dhe i njëjti kontroll i të dhënave personale si në chat. Nuk matet: memoria GPU/RAM e modelit (shfletuesit nuk e ekspozojnë).

### 1.4.9 — 2026-10-23
- Çelësat e ruajtjes tani mbajnë parashtesën e aplikacionit (`ai-liber.*`); të dhënat ekzistuese (gjuha, historia, çelësat API të enkriptuar, kripa) migrohen automatikisht në nisje, dhe kopjet e vjetra `.fff.json` mund të importohen ende.
- fff-kit 1.2.0: ruajtja pa parashtesë u korrigjua
- Promptet e shpejta: kategoria që mungonte "Productivity" u shtua në frëngjisht, gjermanisht, spanjisht, portugalisht dhe italisht (barazi gjuhësh).

### 1.4.7 — 2026-10-22
- Ngarkimi i bibliotekave nuk i beson më një CDN-je: WebLLM 0.2.84 (dhe KaTeX 0.16.9) janë në `vendor/` dhe ngarkohen nga e njëjta origjinë; bibliotekat e modeleve (`.wasm`) vijnë nga një commit i fiksuar i `binary-mlc-llm-libs` dhe verifikohen me SHA-256 SRI (refuzohen në rast mospërputhjeje). CSP nuk lejon më `esm.run`, `cdn.jsdelivr.net` ose të gjithë `raw.githubusercontent.com`.
- ID-të e modeleve Gemma 2 tani përputhen me WebLLM 0.2.84 (`gemma-2-*-it-q4f16_1-MLC`). `NOTICE.md` i ri. Madhësi e shtuar: ~6,4 MB.

- 1.4.6 — 2026-10-22: fff-kit 1.1.4: objektiva prekjeje dhe madhësi minimale teksti
- 1.4.5 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iteracione, mbrojtje kundër clickjacking
- 1.4.4 — 2026-10-22: Dialog pëlqimi para mesazhit të parë te një shërbim i jashtëm pa çelës (Pollinations, DuckDuckGo, AI Horde); konfirmimi i heqjes së modelit përdor një dialog brenda faqes në vend të window.confirm; tekst ≥ 12 px dhe kuti zgjedhjeje më të mëdha në celular.

- 1.4.3 — 2026-10-22: **korrigjim**: emrat e AI Horde dhe të modeleve lokale (LM Studio, Ollama) dhe karta AI Horde në rrjetën explore tani ndjekin gjuhën e zgjedhur.
- **1.4.2 (22 tetor 2026):** Titulli i faqes tani ndjek gjuhën e ndërfaqes; etiketat e listës së modeleve dhe katalogu Explore rindërtohen në gjuhën e ruajtur në nisje (më parë mbeteshin në rumanisht pas ringarkimit); teksti i dialogut të kontrollit të modeleve është përkthyer.
- **1.4.1 — 2026-10-19:** kontrolli i të dhënave personale para dërgimit, treguesi "what leaves" dhe historia lokale opsionale e përshkruar më sipër (prezantuar në 1.1.0) janë të pranishme në versionin aktual: ishin hequr gabimisht në një pastrim të mëparshëm dhe u rizbatuan me të njëjtin sjellje dhe teste të reja (`tests/fff-r8.test.mjs`). Ndërfaqja (përfshirë përshkrimet e modeleve) është e disponueshme në 8 gjuhë, përfshirë hungarishten.
- **1.1.0 — 2026-10-14:** kontroll lokal i të dhënave personale para dërgimit (`FFF.pii`), treguesi "what leaves", histori lokale opsionale e kërkueshme (`FFF.search`), kopje e enkriptuar `.fff.json` (`FFF.bundle`), etiketa e transparencës; teste në `tests/fff-r8.test.mjs`.
- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion
- **11 tetor 2026 (raundi 7)** — në panelin e çelësave API shënimi i sigurisë nuk shfaq më fjalë për fjalë `<strong>NOT</strong>` (etiketat HTML u hoqën nga teksti në 7 gjuhët); titulli "🤖 AI Models" në panelin anësor dhe distinktivët "N models (cache/live)" tani përkthehen kur ndryshon gjuha; etiketat e specifikimeve të modeleve ("Fastest", "Reasoning", "Programming" etj.) u përkthyen në EN/FR/IT/ES/PT/DE; udhëzuesit e ofruesve te Settings shfaqen në anglisht (jo në rumanisht) në gjuhët jo-RO; CSP mban hashin e rillogaritur. Tekstet ligjore nuk u modifikuan. 0 gabime, axe 0 shkelje në 1280×800 dhe 360×740.
- **11 tetor 2026 (ndërhyrja e dytë)** — 112 atributet inline `on*` (85 trajtues të ndryshëm) u zëvendësuan me një dispeçer të deleguar në nivelin `body`, dhe CSP nuk ka më `'unsafe-inline'` në `script-src` (hash `sha256`); barazia e sjelljes u verifikua automatikisht në 12 gjendje të aplikacionit (mbi 6 800 ngjarje të shkrepura në versionin e vjetër dhe të ri, të njëjtat thirrje dhe argumente, 0 ndryshime) dhe me CSP aktiv (0 gabime, 0 shkelje). Katalogu i modeleve tani rindërtohet kur ndryshon gjuha (etiketat "runs in the browser", "Local in browser", grupet e arsyetimit nuk mbeten më në gjuhën e vjetër), udhëzuesit e ofruesve te Settings kanë përkthim në anglisht (në gjuhët e tjera mbeten në rumanisht), etiketa dhe aria-label-et e widget-it të mbështetjes janë përkthyer në 7 gjuhë, dhe ofertat e kredisë provë në udhëzuesit OpenAI/Anthropic janë formuluar si variabla ("check the site"), jo si premtime.
- **11 tetor 2026** — ekrani i mirëseardhjes rigjenerohet kur ndryshon gjuha (më parë mbetej në rumanisht në një ndërfaqe në anglisht/frëngjisht etj.); banderola nuk liston më modele të përkohshme (GPT-4, Llama 70B, DeepSeek R1…); udhëzuesi DuckDuckGo është i datuar dhe mban një paralajmërim për modelet e tërhequra; një shënim i datuar te "Explore" për ndryshimin e planeve falas; një mesazh i qartë "you are offline" (7 gjuhë) në vend të një gabimi rrjeti kur zgjidhni një model që kërkon internet; në 360 px nuk ka më tejkalime horizontale (shiriti i sipërm, faqja Legal).
- Qasshmëria: përmbajtja është në `main` (përfshirë faqen Legal), një titull `h1` i fshehur vizualisht, rendi i titujve u korrigjua, widget-i i mbështetjes ka rolin `complementary`; axe-core: 0 shkelje në 1280×800 dhe 360×740 në faqet Chat, Explore, Tips dhe Legal. 113 atributet inline `onclick`/`onchange` mbetën (CSP lejonte `'unsafe-inline'`; rifaktorimi i tyre do të ishte i rrezikshëm pa teste të gjera regresioni). Aplikacioni nuk ka numër versioni.
