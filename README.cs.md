# AI Liber — Umělá inteligence pro každého

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.4.4 · **Naposledy aktualizováno:** 22. 11. 2026

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Stav:** stabilní (2.2.0). Volitelné šifrování API klíčů heslem je novinka a **nebylo auditováno třetí stranou**.

**Offline:** částečně. Rozhraní a přibalené knihovny se po první návštěvě načítají offline (service worker); každá odpověď chatu vyžaduje připojení k síti vybraného poskytovatele, s výjimkou místních serverů Ollama / LM Studio a modelu WebLLM po jeho stažení.

Chatujte s bezplatnými modely umělé inteligence nebo s vlastními API klíči, a to včetně průvodce nejlepšími bezplatnými AI, v jediném souboru HTML.

**Živá aplikace:** https://chiuta.github.io/AI-Liber/

![Snímek obrazovky](screenshot.en.png)

## Co to je

AI Liber je aplikace v jediném souboru (`index.html`), která nabízí jedno chatovací rozhraní pro několik poskytovatelů jazykových modelů: bezplatné služby bez účtu (například Pollinations, DuckDuckGo AI Chat, AI Horde), služby s vlastním API klíčem (OpenAI, Anthropic, Gemini, Groq, Mistral, OpenRouter, Perplexity), místní servery (Ollama, LM Studio) a model spouštěný přímo v prohlížeči prostřednictvím WebLLM. Obsahuje také sekci s katalogem bezplatných AI, kvíz a náměty na prompty.

## Funkce

- Chat s výběrem modelu/poskytovatele, odesílání tlačítkem „➤ Send“, zastavení probíhajícího požadavku.
- Lišta formátování Markdownu (tučné, kurzíva, přeškrtnuté, kód, seznam, citace, tabulka atd.).
- Panel „Configure API keys“ pro poskytovatele, kteří vyžadují klíč; klíče jsou uchovávány lokálně, zakryté pomocí AES-GCM (aplikace výslovně upozorňuje, že nejde o silné šifrování).
- Tlačítko „Check & update models“ pro obnovení seznamu modelů.
- Podpora místních serverů Ollama (`localhost:11434`) a LM Studio (`localhost:1234`) a místního modelu v prohlížeči (WebLLM).
- Katalog „Best free AIs“, který lze filtrovat podle kategorie (Chat, Research, Images, AI Video, Media, Code, Writing, Productivity, Creative) a podle „No account“ / „Local (browser)“.
- Spodní panel s „⚡ Quick ideas“ (prompty), „🧠 AI Quiz“ a „⌨️ Shortcuts“.
- Rozhraní v 8 jazycích: rumunština, angličtina, francouzština, němčina, španělština, portugalština, italština, maďarština.
- Texty o ochraně soukromí (GDPR), podmínky a informace o cookies/místním úložišti v každém jazyce.

## Funkce ochrany soukromí (od verze 1.1.0)

- **Místní kontrola osobních údajů před odesláním** (`FFF.pii`): když má zpráva odejít externí službě (Pollinations, DuckDuckGo, AI Horde, služby s API klíčem), aplikace lokálně hledá e-maily, telefonní čísla, IBAN (mod 97), CNP (kontrolní číslice), karty (Luhn), IP adresy, klíče/tokeny. Pokud něco najde, nic neodešle, dokud nevyberete: „Mask the ticked items and continue“, „Continue without masking“ nebo „Cancel“ (text zůstane v poli). Lze ji vypnout v postranním panelu (volba se uchovává). U místních modelů (WebLLM, Ollama, LM Studio) se dialog nezobrazuje, protože text neopouští počítač.
- **Indikátor „What leaves this device“** vedle výběru modelu: „Local: messages stay in the browser“ (WebLLM), „Local: messages go only to the server on this computer“ (Ollama/LM Studio) nebo „Messages go to <host>“ (externí služby). U WebLLM indikátor upřesňuje, že soubory modelu se při prvním použití stahují ze sítě, ale váš text neopouští zařízení.
- **Volitelná místní historie konverzací (ve výchozím stavu vypnuta):** pokud zaškrtnete „Save conversations on this device“, konverzace se ukládají do `localStorage` (klíče `ai-liber.conv`, `ai-liber.hist`), případně s maskovanými osobními údaji (tlačítko „Search for personal data in the history“). Panel „🗂 Local history“ nabízí místní vyhledávání podle významu (`FFF.search`: BM25, diakritika, příbuzné tvary, zvýrazněné úryvky), pokračování v konverzaci v chatu, mazání po jednotlivých konverzacích a export do Markdownu.
- **Šifrovaná kopie historie** prostřednictvím štítku transparentnosti (Export encrypted, heslo). API klíče a tajný klíč relace do kopie **nejsou** zahrnuty (ověřeno testem).

### Omezení
- Detekce osobních údajů je heuristická (vlastní jména a adresy mají nízkou spolehlivost). Nezaručuje nepřítomnost citlivých údajů.
- Maskování se vztahuje na text v poli zprávy, nikoli na soubory, které již byly do chatu nahrány.
- Historie má omezenou velikost; při jejím překročení se nejstarší konverzace odstraní (se zprávou).

**Sada FFF.** Ze `fff-kit` (vložené do `index.html`, bez sítě) se používají moduly `core, label, bundle, pii, search`: štítek transparentnosti (stiskněte verzi v patičce), export/import/mazání `.fff.json` s volitelným šifrováním AES-GCM + PBKDF2, místní detekce osobních údajů a místní vyhledávání BM25. Politika CSP **nebyla oproti předchozí verzi změněna**, kromě hashů `sha256` vložených skriptů (nové styly jsou v `<style>`, na které se vztahuje již přítomné `style-src 'unsafe-inline'`; nebyl přidán žádný nový hostitel). Překlady nových textů do fr/it/es/pt/hu/de jsou automatické a **nebyly ověřeny rodilými mluvčími**. Detekce osobních údajů je heuristická: může něco přehlédnout nebo chybně označit; nenahrazuje vaši vlastní kontrolu.

## Uživatelská příručka

1. Otevřete aplikaci a vyberte jazyk ve výběru jazyka (Romanian, English, Français, Deutsch, Español, Português, Italiano, Magyar).
2. Vyberte model ze seznamu. Modely označené „No account“ klíč nevyžadují.
3. U poskytovatele s klíčem: stiskněte „⚙️ Configure API keys“, zadejte klíč požadovaného poskytovatele a okno zavřete.
4. Napište zprávu do textového pole a stiskněte Enter nebo „➤ Send“. Shift+Enter vloží nový řádek.
5. Formátování: Ctrl+B (tučné), Ctrl+I (kurzíva), Ctrl+Z (zpět); Esc zavírá okna; ↑↓ procházejí seznam modelů.
6. U místních modelů: spusťte Ollama příkazem `OLLAMA_ORIGINS=* ollama serve` nebo server LM Studio na portu 1234 a poté vyberte místní model.
7. Použijte „⚡ Quick ideas“, „🧠 AI Quiz“ nebo sekci „Best free AIs“ jako inspiraci a k objevování služeb.
8. Chcete-li data smazat, použijte možnosti popsané v okně ochrany soukromí nebo vymažte data webu v prohlížeči.

## Soukromí a síť

Aplikace **není striktně offline**: chat funguje pouze tak, že kontaktuje služby, které si vyberete.

- **Uchování API klíčů:** klíče jsou šifrovány (AES-GCM) náhodným tajným klíčem uloženým v `sessionStorage`; v praxi přežijí opětovné načtení téže karty, ale **ne novou kartu ani restart prohlížeče** (tajný klíč se ztratí, šifrované klíče zůstanou v `localStorage` nečitelné), takže je nutné je zadat znovu. Ověřeno testem (opětovné načtení: klíč zůstane; nová karta: prázdné).
- **Místní úložiště (localStorage):** jazyk (`ai-liber.lang`), zakryté API klíče (`ai-liber.aik.enc_*`, `ai-liber.aik.*`) se solí (`ai-liber.ksalt`), místní seznam modelů, které vrátily chybu 404 (`ai-liber.404`), předvolba rozhraní (`ai-liber.sbw`), volba automatické aktualizace seznamu modelů (`ai-liber.pollauto`, pouze pokud ji zaškrtnete). V `sessionStorage`: tajný klíč relace (`ailib_ssec`). Dále: předvolba kontroly osobních údajů (`ai-liber.piiguard`) a, pouze pokud volbu zaškrtnete, místní historie (`ai-liber.hist`, `ai-liber.conv`).
- **Při načtení stránky:** na Pollinations se neodesílá žádný automatický požadavek. Aktuální seznam modelů (`https://text.pollinations.ai/models`) se vyžádá pouze tehdy, když stisknete „Reload Pollinations models“ / „Check & update models“ nebo výslovně zaškrtnete v postranním panelu „Automatically update the list at startup“ (opt-in, ve výchozím stavu vypnuto; předvolba se uchovává v `ai-liber.pollauto`). Do té doby se používá místní katalog na stránce. Když odpověď obsahuje vzorce (`$…$`), KaTeX se načte z `vendor/` (stejný původ, s kontrolou integrity SRI).
- **Kontaktovaní externí hostitelé, a to teprve po vaší akci (odeslání zprávy, opětovné načtení seznamu, zapnutí WebLLM):** `text.pollinations.ai`, `auth.pollinations.ai` (Pollinations); `duckduckgo.com` (DuckDuckGo AI Chat); `aihorde.net` (AI Horde); `api.openai.com`, `api.anthropic.com`, `generativelanguage.googleapis.com`, `api.perplexity.ai` a API dalších poskytovatelů, pouze pokud použijete příslušný klíč; `raw.githubusercontent.com/mlc-ai/binary-mlc-llm-libs/00fe7a40e57e5e8eb9fef87526a4bf28ad5846c0/` (knihovna modelu `.wasm`, připnutý commit, ověřovaná WebLLM pomocí SHA-256 SRI; pouze když zapnete model v prohlížeči) a `huggingface.co/mlc-ai/` (+ `*.huggingface.co`, `*.hf.co`) pro váhy, které nemají připnutý hash. Samotný WebLLM (`@mlc-ai/web-llm@0.2.84`) je ve `vendor/`, nikoli na CDN.
- Vaše zprávy se odesílají vybranému poskytovateli; platí jeho zásady. Klíče se odesílají pouze poskytovateli, kterému patří.
- Soubory nahrané do chatu se zpracovávají lokálně v prohlížeči (`vendor/mammoth.browser.min.js` pro .docx, `vendor/pdfjs/` pro PDF), ale extrahovaný text se spolu se zprávou dostane k vybranému poskytovateli. Katalogy obsahují externí odkazy (pouze navigace, po kliknutí).
- **CSP:** inline skript je povolen pouze pomocí hashe `sha256` (žádné `'unsafe-inline'` v `script-src`); události UI zpracovává delegovaný dispatcher (`data-onclick`, `data-onchange`, `data-oninput`, `data-onkeydown` + `data-arg`), bez inline atributů `on*`. **Po jakékoli změně skriptu přepočítejte hash v meta CSP.** `script-src` povoluje pouze `'self'` (plus inline hash): WebLLM, KaTeX, pdf.js a mammoth se načítají z `vendor/`; není povolen žádný hostitel CDN. Viz `NOTICE.md`.
- Místní servery (`localhost`) se kontaktují pouze tehdy, když je vyberete; ze stránek HTTPS může prohlížeč blokovat volání `http://localhost` (smíšený obsah).

## Šifrování API klíčů heslem (od verze 2.1.0, volitelné)

V okně „⚙️ API keys“ je karta „Password protection“. **Ve výchozím stavu vypnuto**: klíče fungují přesně jako dříve (zakryté pomocí AES-GCM, tajný klíč v `sessionStorage`).

- Po zapnutí se klíče placených poskytovatelů, které jsou právě dostupné v relaci, zašifrují pomocí **AES-256-GCM** s klíčem odvozeným z vašeho hesla pomocí **PBKDF2-SHA256, 600 000 iterací a náhodné 16bajtové soli** a uloží se jako jedna obálka do `ai-liber.aik.vault`. Staré záznamy se smažou až poté, co byla obálka úspěšně zpětně načtena a dešifrována (migrace bez ztráty). „Turn off protection“ provede opak po potvrzení hesla.
- Aplikace si vyžádá heslo při otevření (dialog můžete zavřít; klíče pak zůstanou nedostupné) a klíče se poté uchovávají pouze v paměti. „Lock now“ je z paměti odstraní.
- **Upřímná omezení:** komponenta je malá a **nebyla auditována třetí stranou**; heslo nelze obnovit (pokud je zapomenete, zadejte klíče znovu); nechrání před škodlivým skriptem nebo rozšířením prohlížeče, které běží na stránce, zatímco jsou klíče odemčené; krátké heslo lze offline uhodnout. Text rozhraní karty existuje v rumunštině a angličtině (ostatní jazyky se vrací k angličtině).
- Testy: `node tests/keyvault-core.test.mjs` (WebCrypto v Node: celý cyklus, špatné heslo, manipulace, iterace) a `node tests/keyvault-ui.test.mjs` (bezhlavý prohlížeč: zapnutí, opětovné načtení, odemčení, přidání klíče, vypnutí).
- Jazyky: karta a dialogy jsou dostupné ve všech 8 jazycích rozhraní (RO a EN psané ručně; FR/IT/ES/PT/DE/HU jsou **strojové překlady neověřené rodilými mluvčími**). Test: `node tests/keyvault-i18n.test.mjs`.

## AI Liber vs. Nexus fără frontiere

Obě jsou chatovací front-endy v jediném souboru a překrývají se v části „chat s vlastním API klíčem“; jsou záměrně udržovány odděleně.

| | AI Liber | Nexus fără frontiere |
|---|---|---|
| Cíl | Brána pro každého: bezplatné modely bez účtu, průvodce bezplatnými AI, kvíz, náměty na prompty | Pracovní nástroj pro lidi, kteří už klíče mají: agenti, krokové toky, vlastní agenti |
| Služby bez účtu / bezplatné | Ano (Pollinations, DuckDuckGo, AI Horde) | Ne: vyžaduje se klíč (nebo místní endpoint) |
| Model v prohlížeči (WebLLM) a místní Ollama / LM Studio | Ano | Místní endpointy pouze přes „Custom“ |
| Agenti a toky agentů | Ne | Ano |
| Poskytovatelé | OpenAI, Anthropic, Gemini, Groq, Mistral, OpenRouter, Perplexity a další | Anthropic, OpenAI, Google a „Custom“ (kompatibilní s OpenAI) |

Viz také: https://chiuta.github.io/Nexus-fara-frontiere/

## Omezení

Odpovědi AI mohou být chybné; aplikace pod polem zprávy zobrazuje upozornění „AI can make mistakes. For medical/legal/financial info — consult a specialist“ (v jazyce rozhraní). Zprávy zpracovávají vybraní poskytovatelé podle svých zásad.

## Spuštění lokálně / offline

Stáhněte `index.html` a otevřete jej v prohlížeči. Rozhraní, katalog, kvíz a průvodci fungují bez internetu; pro jakoukoli odpověď chatu potřebujete připojení k vybranému poskytovateli (nebo k místnímu serveru Ollama/LM Studio běžícímu na vašem počítači).

## Licence

MIT — viz soubor LICENSE

## Audit

Audit: 2026-10-10 (kolo 2: 2026-10-11) — `fetchPollModels()` je nyní opt-in (už se nespouští při startu ani při `visibilitychange` bez vašeho souhlasu); zpráva v rozhraní o klíčích výslovně říká, že vydrží jen po dobu relace karty; KaTeX z cdn.jsdelivr.net (index.html:~7063). Vykreslování Markdownu v odpovědích AI je chráněno proti XSS (testováno s `<img onerror>`, `javascript:`, vloženými atributy v href, vzorci). Opravy kontrastu a fokusu.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikace je nabízena v duchu hnutí TROM bez obchodu (trade-free) (trom.tf); dobrovolná podpora je volitelná.

## Shrnutí

AI Liber je chatovací front-end v jediném souboru HTML pro bezplatné AI služby bez účtu, API s vlastním klíčem, místní servery Ollama/LM Studio a model WebLLM v prohlížeči, spolu s adresářem bezplatných nástrojů AI, kvízem a náměty na prompty. 8 jazyků rozhraní. Klíče se uchovávají v localStorage (zakryté pomocí AES-GCM, nejde o silné šifrování). Chat vyžaduje přístup k internetu k vybranému poskytovateli. Licence MIT.

## Zdroje ověřené dne 02.11.2026
- Anthropic (https://platform.claude.com/docs/en/about-claude/models/overview a .../model-deprecations): `claude-sonnet-4-20250514` vyřazen (15. června 2026) -> `claude-sonnet-5-5`; `claude-opus-4-6` -> `claude-opus-5-5`; `claude-haiku-4-5-20251001` ponechán (stále aktivní).
- OpenAI (https://developers.openai.com/api/docs/deprecations): `o1-mini` vyřazen 27. 10. 2025 -> `gpt-5.6-sol` (náhrada, kterou OpenAI uvádí pro o3-mini); `gpt-4o` a `gpt-4o-mini` ponechány (ukončení plánováno na 14. 1. 2027).
- Google (https://ai.google.dev/gemini-api/docs/deprecations): `gemini-2.0-flash` ukončen (1. června 2026) -> `gemini-3.6-flash`; `gemini-1.5-pro` již není uveden -> `gemini-3.8-flash`.
- Groq (https://console.groq.com/docs/deprecations): `llama-3.3-70b-versatile` ukončen 16. 8. 2026 -> `openai/gpt-oss-120b`; `mixtral-8x7b-32768` ukončen 20. 3. 2025 -> `qwen/qwen3.8-27b`.
- Perplexity: `llama-3.1-sonar-large-128k-online` ukončen -> `sonar-pro` (https://community.perplexity.ai/t/seeking-alternatives-for-llama-3-1-sonar-large-128k-online-after-february-22-2025/104).
- DuckDuckGo AI Chat: seznam bezplatných modelů z https://duckduckgo.com/duckduckgo-help-pages/duckai/chat-models (text v aplikaci aktualizován); ID API DuckDuckGo napevno zapsaná v aplikaci nelze ověřit a byla ponechána beze změny.
- Adresář nástrojů: Tome odstraněn (produkt ukončen 30. 4. 2025); Ollama -> https://ollama.com; bezplatný ChatGPT = model GPT Luna (Engadget, srpen 2026); Meta AI běží na Muse Spark; Playground: 10 obrázků každé 3 hodiny, doména playground.com.
- Neověřeno: ID „:free“ na OpenRouter, katalog a limity Pollinations (zdroje si protiřečí), většina ostatních položek adresáře.

## Zdroje ověřené dne 11.10.2026
- DuckDuckGo AI Chat (duck.ai), bezplatné modely bez účtu: TechRadar, „Duck.ai by DuckDuckGo review“, 13. července 2026 (https://techradar.com/pro/duck-ai-review): Claude 4.5 Haiku, GPT-4o mini, GPT-5 mini, gpt-oss-120b, Llama 4 Scout, Mistral Small 3 24B. Modely napevno zapsané v aplikaci pro DuckDuckGo (Claude 3 Haiku, Llama 3.1 70B, Mixtral 8x7B, o3-mini) mohou být vyřazeny; ID API DuckDuckGo nelze bez sítě ověřit a nebyla změněna (aplikace má „Check & update models“ a seznam modelů, které vracejí 404).
- Pollinations (text, bez klíče, ~1 požadavek/15 s anonymně, volitelný bezplatný klíč): https://free-llm.com/provider/pollinations-ai (stránka aktualizována v říjnu 2026).
- Právní texty (verze „v1.0 · 12. dubna 2026“) nebyly v tomto kole upraveny; jejich datum je rozhodnutím autora a nebylo změněno.

## Historie / Seznam změn

### 2.0.0 — 2026-10-26
- Nová **Model lab** (🧪 v postranním panelu a v horní liště): pošlete stejnou otázku několika modelům za sebou a porovnejte dobu do prvního tokenu, celkovou dobu, znaky/s a (pouze Chrome) změnu haldy JS naměřenou na tomto zařízení; profil soukromí pro každý model (zůstává v prohlížeči / pouze váš místní server / který externí hostitel), místní registr s mediány pro jednotlivé modely a vašimi preferovanými odpověďmi, export do JSON/CSV. Platí stejný souhlas pro externí služby bez klíče a stejná kontrola osobních údajů jako v chatu. Neměří se: paměť GPU/RAM modelu (prohlížeče ji nezpřístupňují).

### 1.4.9 — 2026-10-23
- Klíče úložiště nyní nesou prefix aplikace (`ai-liber.*`); existující data (jazyk, historie, šifrované API klíče, sůl) se při startu migrují automaticky a staré kopie `.fff.json` lze stále importovat.
- fff-kit 1.2.0: opraveno úložiště bez prefixu
- Rychlé prompty: chybějící kategorie „Productivity“ byla doplněna ve francouzštině, němčině, španělštině, portugalštině a italštině (jazyková parita).

### 1.4.7 — 2026-10-22
- Načítání knihoven už nevěří CDN: WebLLM 0.2.84 (a KaTeX 0.16.9) jsou ve `vendor/` a načítají se ze stejného původu; knihovny modelů (`.wasm`) pocházejí z připnutého commitu `binary-mlc-llm-libs` a ověřují se pomocí SHA-256 SRI (při neshodě se odmítnou). CSP již nepovoluje `esm.run`, `cdn.jsdelivr.net` ani celý `raw.githubusercontent.com`.
- ID modelů Gemma 2 nyní odpovídají WebLLM 0.2.84 (`gemma-2-*-it-q4f16_1-MLC`). Nový `NOTICE.md`. Přidaná velikost: ~6,4 MB.

- 1.4.6 — 2026-10-22: fff-kit 1.1.4: dotykové plochy a minimální velikost textu
- 1.4.5 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu
- 1.4.4 — 2026-10-22: Dialog souhlasu před první zprávou externí službě bez klíče (Pollinations, DuckDuckGo, AI Horde); potvrzení odebrání modelu používá dialog na stránce místo window.confirm; text ≥ 12 px a větší zaškrtávací políčka na mobilu.

- 1.4.3 — 2026-10-22: **oprava**: názvy AI Horde a místních modelů (LM Studio, Ollama) a karta AI Horde v mřížce Explore nyní následují vybraný jazyk.
- **1.4.2 (22. října 2026):** Název stránky nyní následuje jazyk rozhraní; popisky seznamu modelů a katalog Explore se při startu přestavují v uloženém jazyce (dříve po opětovném načtení zůstávaly rumunsky); text dialogu kontroly modelů je přeložen.
- **1.4.1 — 2026-10-19:** kontrola osobních údajů před odesláním, indikátor „what leaves“ a volitelná místní historie popsané výše (zavedené ve verzi 1.1.0) jsou přítomny v aktuální verzi: při dřívějším úklidu byly omylem odstraněny a byly znovu implementovány se stejným chováním a novými testy (`tests/fff-r8.test.mjs`). Rozhraní (včetně popisů modelů) je k dispozici v 8 jazycích, včetně maďarštiny.
- **1.1.0 — 2026-10-14:** místní kontrola osobních údajů před odesláním (`FFF.pii`), indikátor „what leaves“, volitelná prohledávatelná místní historie (`FFF.search`), šifrovaná kopie `.fff.json` (`FFF.bundle`), štítek transparentnosti; testy v `tests/fff-r8.test.mjs`.
- 1.0.0 — 2026-10-12: v aplikaci se zobrazuje verze a datum poslední aktualizace
- **11. října 2026 (kolo 7)** — v panelu API klíčů poznámka o bezpečnosti již nezobrazuje doslovné `<strong>NOT</strong>` (značky HTML byly z textu ve 7 jazycích odstraněny); záhlaví „🤖 AI Models“ v postranním panelu a odznaky „N models (cache/live)“ se nyní při změně jazyka překládají; popisky specifikací modelů („Fastest“, „Reasoning“, „Programming“ atd.) jsou přeloženy do EN/FR/IT/ES/PT/DE; průvodci poskytovateli v Nastavení se v jazycích jiných než RO zobrazují anglicky (nikoli rumunsky); CSP si ponechává přepočítaný hash. Právní texty nebyly upraveny. 0 chyb, axe 0 porušení při 1280×800 a 360×740.
- **11. října 2026 (druhý zásah)** — 112 inline atributů `on*` (85 různých handlerů) bylo nahrazeno delegovaným dispatcherem na úrovni `body` a CSP již nemá `'unsafe-inline'` v `script-src` (hash `sha256`); shoda chování byla ověřena automaticky v 12 stavech aplikace (přes 6 800 vyvolaných událostí na staré a nové verzi, stejná volání a argumenty, 0 rozdílů) a s aktivním CSP (0 chyb, 0 porušení). Katalog modelů se nyní při změně jazyka přestavuje (popisky „runs in the browser“, „Local in browser“ a skupiny uvažování už nezůstávají ve starém jazyce), průvodci poskytovateli v Nastavení mají anglický překlad (v ostatních jazycích zůstávají rumunsky), popisek a aria-labely widgetu podpory jsou přeloženy do 7 jazyků a nabídky zkušebních kreditů v průvodcích OpenAI/Anthropic jsou formulovány jako proměnné („zkontrolujte web“), nikoli jako sliby.
- **11. října 2026** — uvítací obrazovka se při změně jazyka znovu vygeneruje (dříve zůstávala rumunsky v anglickém/francouzském atd. rozhraní); banner již neuvádí pomíjivé modely (GPT-4, Llama 70B, DeepSeek R1…); průvodce DuckDuckGo je datován a nese upozornění na vyřazené modely; datovaná poznámka v „Explore“ o měnících se bezplatných plánech; jasná zpráva „jste offline“ (7 jazyků) místo síťové chyby, když vyberete model, který potřebuje internet; na 360 px už nejsou horizontální přetečení (horní lišta, stránka Legal).
- Přístupnost: obsah je v `main` (včetně stránky Legal), vizuálně skrytý nadpis `h1`, opraveno pořadí nadpisů, widget podpory má roli `complementary`; axe-core: 0 porušení při 1280×800 a 360×740 na stránkách Chat, Explore, Tips a Legal. 113 inline atributů `onclick`/`onchange` zůstalo (CSP povoluje `'unsafe-inline'`; jejich refaktorizace by bez rozsáhlých regresních testů byla riziková). Aplikace nemá číslo verze.
