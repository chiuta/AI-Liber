# AI Liber — Umelá inteligencia pre všetkých

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.4.4 · **Posledná aktualizácia:** 2026-11-22

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Stav:** stabilná (2.2.0). Voliteľné šifrovanie API kľúčov heslom je nové a **nebolo auditované treťou stranou**.

**Offline:** čiastočne. Rozhranie a priložené knižnice sa po prvej návšteve načítajú offline (service worker); každá odpoveď v chate vyžaduje sieťové pripojenie k zvolenému poskytovateľovi, okrem lokálnych serverov Ollama / LM Studio a modelu WebLLM po jeho stiahnutí.

Četujte s bezplatnými modelmi umelej inteligencie alebo s vlastnými API kľúčmi a nájdite aj sprievodcu najlepšími bezplatnými AI — v jedinom súbore HTML.

**Živá aplikácia:** https://chiuta.github.io/AI-Liber/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

AI Liber je aplikácia v jedinom súbore (`index.html`), ktorá ponúka jedno chatové rozhranie pre viacerých poskytovateľov jazykových modelov: bezplatné služby bez účtu (napríklad Pollinations, DuckDuckGo AI Chat, AI Horde), služby s vlastným API kľúčom (OpenAI, Anthropic, Gemini, Groq, Mistral, OpenRouter, Perplexity), lokálne servery (Ollama, LM Studio) a model spúšťaný priamo v prehliadači cez WebLLM. Obsahuje aj sekciu s katalógom bezplatných AI, kvíz a nápady na prompty.

## Funkcie

- Chat s výberom modelu/poskytovateľa, odosielaním tlačidlom „➤ Odoslať” a zastavením prebiehajúcej požiadavky.
- Panel formátovania Markdown (tučné, kurzíva, prečiarknuté, kód, zoznam, citát, tabuľka atď.).
- Panel „Nastaviť API kľúče” pre poskytovateľov, ktorí vyžadujú kľúč; kľúče sa uchovávajú lokálne, zakryté pomocou AES-GCM (aplikácia výslovne upozorňuje, že ide o slabé šifrovanie).
- Tlačidlo „Skontrolovať a aktualizovať modely” na obnovenie zoznamu modelov.
- Podpora lokálnych serverov Ollama (`localhost:11434`) a LM Studio (`localhost:1234`) a lokálneho modelu v prehliadači (WebLLM).
- Katalóg „Najlepšie bezplatné AI” s filtrovaním podľa kategórie (Chat, Výskum, Obrázky, AI video, Médiá, Kód, Písanie, Produktivita, Kreativita) a podľa „Bez účtu” / „Lokálne (v prehliadači)”.
- Spodný panel s „⚡ Rýchle nápady” (prompty), „🧠 AI kvíz” a „⌨️ Skratky”.
- Rozhranie v 8 jazykoch: rumunčina, angličtina, francúzština, nemčina, španielčina, portugalčina, taliančina, maďarčina.
- Texty o ochrane súkromia (GDPR), podmienky a informácie o cookies/lokálnom úložisku, v každom jazyku.

## Funkcie ochrany súkromia (od 1.1.0)

- **Lokálna kontrola osobných údajov pred odoslaním** (`FFF.pii`): keď sa správa chystá odísť do externej služby (Pollinations, DuckDuckGo, AI Horde, služby s API kľúčom), aplikácia lokálne hľadá e-maily, telefónne čísla, IBAN (mod 97), CNP (kontrolná číslica), karty (Luhn), IP adresy, kľúče/tokeny. Ak niečo nájde, nič neodošle, kým nezvolíte: „Zamaskovať označené položky a pokračovať”, „Pokračovať bez maskovania” alebo „Zrušiť” (text zostane v poli). Dá sa vypnúť v bočnom paneli (nastavenie sa uchová). Pri lokálnych modeloch (WebLLM, Ollama, LM Studio) sa dialóg nezobrazuje, pretože text neopúšťa počítač.
- **Indikátor „Čo opúšťa toto zariadenie”** vedľa výberu modelu: „Lokálne: správy zostávajú v prehliadači” (WebLLM), „Lokálne: správy idú iba na server v tomto počítači” (Ollama/LM Studio) alebo „Správy idú na <host>” (externé služby). Pri WebLLM indikátor upresňuje, že súbory modelu sa pri prvom použití sťahujú zo siete, ale váš text neodchádza.
- **Voliteľná lokálna história konverzácií (štandardne vypnutá):** ak začiarknete „Ukladať konverzácie na tomto zariadení”, konverzácie sa uchovávajú v `localStorage` (kľúče `ai-liber.conv`, `ai-liber.hist`), s maskovaním osobných údajov, ak si to želáte (tlačidlo „Hľadať osobné údaje v histórii”). Panel „🗂 Lokálna história” má lokálne vyhľadávanie podľa zmyslu (`FFF.search`: BM25, diakritika, blízke tvary, zvýraznené úryvky), pokračovanie v konverzácii v chate, mazanie po jednotlivých konverzáciách, export do Markdownu.
- **Šifrovaná kópia histórie** cez štítok transparentnosti (Exportovať šifrovane, heslo). API kľúče a tajomstvo relácie **nie sú** v kópii zahrnuté (overené testom).

### Obmedzenia
- Detekcia osobných údajov je heuristická (vlastné mená a adresy majú nízku istotu). Nezaručuje absenciu citlivých údajov.
- Maskovanie sa vzťahuje na text v poli správy, nie na súbory, ktoré už boli nahrané do chatu.
- História má limit veľkosti; po jeho prekročení sa najstaršie konverzácie odstránia (so správou).

**Sada FFF.** Z `fff-kit` (vložený do `index.html`, bez siete) sa používajú moduly `core, label, bundle, pii, search`: štítok transparentnosti (stlačte verziu v päte), export/import/mazanie `.fff.json` s voliteľným šifrovaním AES-GCM + PBKDF2, lokálna detekcia osobných údajov a lokálne vyhľadávanie BM25. Politika CSP **nebola zmenená** oproti predchádzajúcej verzii okrem hashov `sha256` vložených skriptov (nové štýly sú v `<style>`, na ktoré sa už vzťahuje existujúce `style-src 'unsafe-inline'`; nebol pridaný žiadny nový hostiteľ). Preklady nových textov do fr/it/es/pt/hu/de sú automatické a **neoverili ich rodení hovoriaci**. Detekcia osobných údajov je heuristická: môže niečo prehliadnuť alebo chybne označiť; nenahrádza vašu vlastnú kontrolu.

## Používateľská príručka

1. Otvorte aplikáciu a vyberte jazyk vo výbere jazyka (Romanian, English, Français, Deutsch, Español, Português, Italiano, Magyar).
2. Vyberte model zo zoznamu. Modely označené „Bez účtu” nevyžadujú kľúč.
3. Pri poskytovateľovi s kľúčom: stlačte „⚙️ Nastaviť API kľúče”, zadajte kľúč požadovaného poskytovateľa a zatvorte okno.
4. Napíšte správu do textového poľa a stlačte Enter alebo „➤ Odoslať”. Shift+Enter vloží nový riadok.
5. Formátovanie: Ctrl+B (tučné), Ctrl+I (kurzíva), Ctrl+Z (späť); Esc zatvára okná; ↑↓ sa pohybujú v zozname modelov.
6. Pri lokálnych modeloch: spustite Ollama príkazom `OLLAMA_ORIGINS=* ollama serve` alebo server LM Studio na porte 1234 a potom vyberte lokálny model.
7. Použite „⚡ Rýchle nápady”, „🧠 AI kvíz” alebo sekciu „Najlepšie bezplatné AI” ako inšpiráciu a na objavovanie služieb.
8. Na odstránenie údajov použite možnosti opísané v okne o ochrane súkromia alebo vymažte údaje stránky v prehliadači.

## Súkromie a sieť

Aplikácia **nie je prísne offline**: chat funguje len tak, že kontaktuje služby, ktoré si zvolíte.

- **Uchovanie API kľúčov:** kľúče sú šifrované (AES-GCM) náhodným tajomstvom uloženým v `sessionStorage`; v praxi prežijú opätovné načítanie tej istej karty, ale **nie novú kartu ani reštart prehliadača** (tajomstvo sa stratí, šifrované kľúče v `localStorage` zostanú nečitateľné), takže ich treba zadať znova. Overené testom (opätovné načítanie: kľúč zostane; nová karta: prázdne).
- **Lokálne úložisko (localStorage):** jazyk (`ai-liber.lang`), zakryté API kľúče (`ai-liber.aik.enc_*`, `ai-liber.aik.*`) so soľou (`ai-liber.ksalt`), lokálny zoznam modelov, ktoré vrátili chybu 404 (`ai-liber.404`), predvoľba rozhrania (`ai-liber.sbw`), možnosť automatickej aktualizácie zoznamu modelov (`ai-liber.pollauto`, iba ak ju začiarknete). V `sessionStorage`: tajomstvo relácie (`ailib_ssec`). Ďalej: predvoľba kontroly osobných údajov (`ai-liber.piiguard`) a, iba ak začiarknete túto možnosť, lokálna história (`ai-liber.hist`, `ai-liber.conv`).
- **Pri načítaní stránky:** do Pollinations sa neodosiela žiadna automatická požiadavka. Aktuálny zoznam modelov (`https://text.pollinations.ai/models`) sa vyžiada len vtedy, ak stlačíte „Znovu načítať modely Pollinations” / „Skontrolovať a aktualizovať modely” alebo výslovne začiarknete v bočnom paneli „Automaticky aktualizovať zoznam pri spustení” (voliteľné, štandardne vypnuté; predvoľba sa uchováva v `ai-liber.pollauto`). Dovtedy sa používa lokálny katalóg v stránke. Keď odpoveď obsahuje vzorce (`$…$`), KaTeX sa načíta z `vendor/` (rovnaký pôvod, s kontrolou integrity SRI).
- **Kontaktovaní hostitelia tretích strán, až po vašej akcii (odoslanie správy, opätovné načítanie zoznamu, zapnutie WebLLM):** `text.pollinations.ai`, `auth.pollinations.ai` (Pollinations); `duckduckgo.com` (DuckDuckGo AI Chat); `aihorde.net` (AI Horde); `api.openai.com`, `api.anthropic.com`, `generativelanguage.googleapis.com`, `api.perplexity.ai` a API ďalších poskytovateľov, iba ak používate príslušný kľúč; `raw.githubusercontent.com/mlc-ai/binary-mlc-llm-libs/00fe7a40e57e5e8eb9fef87526a4bf28ad5846c0/` (knižnica modelu `.wasm`, pripnutý commit, overovaná WebLLM pomocou SHA-256 SRI; iba keď zapnete model v prehliadači) a `huggingface.co/mlc-ai/` (+ `*.huggingface.co`, `*.hf.co`) pre váhy, ktoré nemajú pripnutý hash. Samotný WebLLM (`@mlc-ai/web-llm@0.2.84`) je vo `vendor/`, nie na CDN.
- Vaše správy sa odosielajú zvolenému poskytovateľovi; platia jeho zásady. Kľúče sa odosielajú iba poskytovateľovi, ktorému patria.
- Súbory nahrané do chatu sa spracúvajú lokálne v prehliadači (`vendor/mammoth.browser.min.js` pre .docx, `vendor/pdfjs/` pre PDF), ale extrahovaný text sa spolu so správou dostane k zvolenému poskytovateľovi. Katalógy obsahujú externé odkazy (iba navigácia, po kliknutí).
- **CSP:** vložený skript je povolený iba cez hash `sha256` (bez `'unsafe-inline'` v `script-src`); udalosti rozhrania spracúva delegovaný dispečer (`data-onclick`, `data-onchange`, `data-oninput`, `data-onkeydown` + `data-arg`), bez vložených atribútov `on*`. **Po každej zmene skriptu prepočítajte hash v meta značke CSP.** `script-src` povoľuje iba `'self'` (plus vložený hash): WebLLM, KaTeX, pdf.js a mammoth sa načítavajú z `vendor/`; nie je povolený žiadny hostiteľ CDN. Pozri `NOTICE.md`.
- Lokálne servery (`localhost`) sa kontaktujú iba vtedy, ak ich vyberiete; zo stránok HTTPS môže prehliadač blokovať volania na `http://localhost` (zmiešaný obsah).

## Šifrovanie API kľúčov heslom (od 2.1.0, voliteľné)

V okne „⚙️ API kľúče” je karta „Ochrana heslom”. **Štandardne vypnutá**: kľúče fungujú presne ako predtým (zakryté pomocou AES-GCM, tajomstvo v `sessionStorage`).

- Po zapnutí sa kľúče platených poskytovateľov, ktoré sú práve k dispozícii v relácii, zašifrujú pomocou **AES-256-GCM** kľúčom odvodeným z vášho hesla cez **PBKDF2-SHA256, 600 000 iterácií a náhodnú 16-bajtovú soľ** a uložia sa ako jedna obálka v `ai-liber.aik.vault`. Staré záznamy sa vymažú až po tom, čo sa obálka úspešne načíta späť a dešifruje (migrácia bez strát). „Vypnúť ochranu” robí opak po potvrdení hesla.
- Aplikácia si pri otvorení vypýta heslo (dialóg môžete zavrieť; kľúče potom zostanú nedostupné) a kľúče sa potom držia iba v pamäti. „Zamknúť teraz” ich z pamäte odstráni.
- **Úprimné obmedzenia:** komponent je malý a **nebol auditovaný treťou stranou**; heslo sa nedá obnoviť (ak ho zabudnete, zadajte kľúče znova); nechráni pred škodlivým skriptom alebo rozšírením prehliadača bežiacim na stránke, kým sú kľúče odomknuté; krátke heslo sa dá uhádnuť offline. Text rozhrania karty existuje v rumunčine a angličtine (ostatné jazyky sa vrátia na angličtinu).
- Testy: `node tests/keyvault-core.test.mjs` (WebCrypto v Node: celý cyklus, nesprávne heslo, manipulácia, iterácie) a `node tests/keyvault-ui.test.mjs` (prehliadač bez rozhrania: zapnutie, opätovné načítanie, odomknutie, pridanie kľúča, vypnutie).
- Jazyky: karta a dialógy sú k dispozícii vo všetkých 8 jazykoch rozhrania (RO a EN písané ručne; FR/IT/ES/PT/DE/HU sú **strojové preklady, ktoré neoverili rodení hovoriaci**). Test: `node tests/keyvault-i18n.test.mjs`.

## AI Liber vs. Nexus fără frontiere

Obe sú chatové rozhrania v jedinom súbore a prekrývajú sa v časti „chat s vlastným API kľúčom”; zámerne sú oddelené.

| | AI Liber | Nexus fără frontiere |
|---|---|---|
| Cieľ | Brána pre všetkých: bezplatné modely bez účtu, sprievodca bezplatnými AI, kvíz, nápady na prompty | Pracovný nástroj pre ľudí, ktorí už majú kľúče: agenti, krokové toky, vlastní agenti |
| Služby bez účtu / bezplatné | Áno (Pollinations, DuckDuckGo, AI Horde) | Nie: vyžaduje sa kľúč (alebo lokálny koncový bod) |
| Model v prehliadači (WebLLM) a lokálne Ollama / LM Studio | Áno | Lokálne koncové body iba cez „Custom” |
| Agenti a toky agentov | Nie | Áno |
| Poskytovatelia | OpenAI, Anthropic, Gemini, Groq, Mistral, OpenRouter, Perplexity a ďalší | Anthropic, OpenAI, Google a „Custom” (kompatibilný s OpenAI) |

Pozri aj: https://chiuta.github.io/Nexus-fara-frontiere/

## Obmedzenia

Odpovede AI môžu byť nesprávne; aplikácia pod poľom správy zobrazuje upozornenie „AI sa môže mýliť. Pri lekárskych/právnych/finančných informáciách sa poraďte s odborníkom” (v jazyku rozhrania). Správy spracúvajú zvolení poskytovatelia podľa svojich zásad.

## Spustenie lokálne / offline

Stiahnite `index.html` a otvorte ho v prehliadači. Rozhranie, katalóg, kvíz a príručky fungujú bez internetu; na každú odpoveď v chate potrebujete pripojenie k zvolenému poskytovateľovi (alebo lokálny server Ollama/LM Studio bežiaci na vašom počítači).

## Licencia

MIT — pozri súbor LICENSE

## Audit

Audit: 2026-10-10 (kolo 2: 2026-10-11) — `fetchPollModels()` je teraz voliteľné (už sa nespúšťa pri štarte ani pri `visibilitychange` bez vášho súhlasu); správa v rozhraní o kľúčoch výslovne uvádza, že platia iba počas relácie karty; KaTeX z cdn.jsdelivr.net (index.html:~7063). Vykresľovanie Markdownu v odpovediach AI je chránené proti XSS (testované s `<img onerror>`, `javascript:`, vloženými atribútmi v href, vzorcami). Opravy kontrastu a fokusu.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikácia sa ponúka v duchu hnutia trade-free TROM (trom.tf); dobrovoľná podpora je voliteľná.

## Zhrnutie

AI Liber je chatové rozhranie v jedinom súbore HTML pre bezplatné AI služby bez účtu, API s vlastným kľúčom, lokálne servery Ollama/LM Studio a model WebLLM v prehliadači, spolu s adresárom bezplatných AI nástrojov, kvízom a nápadmi na prompty. 8 jazykov rozhrania. Kľúče sa uchovávajú v localStorage (zakryté pomocou AES-GCM, nie silné šifrovanie). Chat vyžaduje prístup na internet k zvolenému poskytovateľovi. Licencia MIT.

## Zdroje overené 02.11.2026
- Anthropic (https://platform.claude.com/docs/en/about-claude/models/overview a .../model-deprecations): `claude-sonnet-4-20250514` vyradený (15. júna 2026) -> `claude-sonnet-5-5`; `claude-opus-4-6` -> `claude-opus-5-5`; `claude-haiku-4-5-20251001` ponechaný (stále aktívny).
- OpenAI (https://developers.openai.com/api/docs/deprecations): `o1-mini` vyradený 27. okt. 2025 -> `gpt-5.6-sol` (náhrada, ktorú OpenAI uvádza pre o3-mini); `gpt-4o` a `gpt-4o-mini` ponechané (vypnutie plánované na 14. jan. 2027).
- Google (https://ai.google.dev/gemini-api/docs/deprecations): `gemini-2.0-flash` vypnutý (1. júna 2026) -> `gemini-3.6-flash`; `gemini-1.5-pro` už nie je uvedený -> `gemini-3.8-flash`.
- Groq (https://console.groq.com/docs/deprecations): `llama-3.3-70b-versatile` vypnutý 16. aug. 2026 -> `openai/gpt-oss-120b`; `mixtral-8x7b-32768` vypnutý 20. mar. 2025 -> `qwen/qwen3.8-27b`.
- Perplexity: `llama-3.1-sonar-large-128k-online` ukončený -> `sonar-pro` (https://community.perplexity.ai/t/seeking-alternatives-for-llama-3-1-sonar-large-128k-online-after-february-22-2025/104).
- DuckDuckGo AI Chat: zoznam bezplatných modelov z https://duckduckgo.com/duckduckgo-help-pages/duckai/chat-models (text v aplikácii aktualizovaný); ID API DuckDuckGo pevne zapísané v aplikácii nemožno overiť a ostali nezmenené.
- Adresár nástrojov: Tome odstránený (produkt ukončený 30. apr. 2025); Ollama -> https://ollama.com; bezplatný ChatGPT = model GPT Luna (Engadget, august 2026); Meta AI beží na Muse Spark; Playground: 10 obrázkov každé 3 hodiny, doména playground.com.
- Neoverené: ID OpenRouter „:free”, katalóg a limity Pollinations (zdroje si protirečia), väčšina ostatných položiek adresára.

## Zdroje overené 11.10.2026
- DuckDuckGo AI Chat (duck.ai), bezplatné modely bez účtu: TechRadar, „Duck.ai by DuckDuckGo review”, 13. júla 2026 (https://techradar.com/pro/duck-ai-review): Claude 4.5 Haiku, GPT-4o mini, GPT-5 mini, gpt-oss-120b, Llama 4 Scout, Mistral Small 3 24B. Modely pevne zapísané v aplikácii pre DuckDuckGo (Claude 3 Haiku, Llama 3.1 70B, Mixtral 8x7B, o3-mini) môžu byť vyradené; ID API DuckDuckGo nemožno overiť bez siete a neboli zmenené (aplikácia má „Skontrolovať a aktualizovať modely” a zoznam modelov, ktoré vracajú 404).
- Pollinations (text, bez kľúča, ~1 požiadavka/15 s anonymne, voliteľný bezplatný kľúč): https://free-llm.com/provider/pollinations-ai (stránka aktualizovaná v októbri 2026).
- Právne texty (verzia „v1.0 · 12. apríl 2026”) sa v tomto kole nemenili; ich dátum je rozhodnutím autora a nebol zmenený.

## História / Zoznam zmien

### 2.0.0 — 2026-10-26
- Nové **Laboratórium modelov** (🧪 v bočnom paneli a v hornom paneli): odošlite tú istú otázku niekoľkým modelom jeden po druhom a porovnajte čas do prvého tokenu, celkový čas, znakov/s a (iba Chrome) zmenu haldy JS nameranú na tomto zariadení; profil súkromia pre každý model (zostáva v prehliadači / iba váš lokálny server / ktorý externý hostiteľ), lokálny register s mediánmi podľa modelu a vašimi uprednostnenými odpoveďami, export JSON/CSV. Platí rovnaký súhlas pre externé služby bez kľúča a rovnaká kontrola osobných údajov ako v chate. Nemeria sa: pamäť GPU/RAM modelu (prehliadače ju nezverejňujú).

### 1.4.9 — 2026-10-23
- Kľúče úložiska majú teraz predponu aplikácie (`ai-liber.*`); existujúce údaje (jazyk, história, šifrované API kľúče, soľ) sa pri spustení automaticky migrujú a staré kópie `.fff.json` sa stále dajú importovať.
- fff-kit 1.2.0: opravené úložisko bez predpony
- Rýchle prompty: chýbajúca kategória „Produktivita” bola pridaná vo francúzštine, nemčine, španielčine, portugalčine a taliančine (jazyková parita).

### 1.4.7 — 2026-10-22
- Načítavanie knižníc už neverí CDN: WebLLM 0.2.84 (a KaTeX 0.16.9) sú vo `vendor/` a načítavajú sa z rovnakého pôvodu; knižnice modelov (`.wasm`) pochádzajú z pripnutého commitu `binary-mlc-llm-libs` a overujú sa pomocou SHA-256 SRI (pri nezhode sa odmietnu). CSP už nepovoľuje `esm.run`, `cdn.jsdelivr.net` ani celé `raw.githubusercontent.com`.
- ID modelov Gemma 2 teraz zodpovedajú WebLLM 0.2.84 (`gemma-2-*-it-q4f16_1-MLC`). Nový `NOTICE.md`. Pridaná veľkosť: ~6,4 MB.

- 1.4.6 — 2026-10-22: fff-kit 1.1.4: dotykové ciele a minimálna veľkosť textu
- 1.4.5 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu
- 1.4.4 — 2026-10-22: Dialóg súhlasu pred prvou správou externej službe bez kľúča (Pollinations, DuckDuckGo, AI Horde); potvrdenie odstránenia modelu používa dialóg na stránke namiesto window.confirm; text ≥ 12 px a väčšie začiarkavacie polia na mobile.

- 1.4.3 — 2026-10-22: **oprava**: názvy AI Horde a lokálnych modelov (LM Studio, Ollama) a karta AI Horde v mriežke Preskúmať teraz sledujú zvolený jazyk.
- **1.4.2 (22. október 2026):** Názov stránky teraz sleduje jazyk rozhrania; popisky zoznamu modelov a katalóg Preskúmať sa pri spustení znova zostavia v uloženom jazyku (predtým po opätovnom načítaní zostávali v rumunčine); text dialógu kontroly modelov je preložený.
- **1.4.1 — 2026-10-19:** kontrola osobných údajov pred odoslaním, indikátor „čo opúšťa zariadenie” a voliteľná lokálna história opísané vyššie (zavedené v 1.1.0) sú prítomné v aktuálnej verzii: boli omylom odstránené pri skoršom čistení a znova sa implementovali s rovnakým správaním a novými testami (`tests/fff-r8.test.mjs`). Rozhranie (vrátane popisov modelov) je dostupné v 8 jazykoch, vrátane maďarčiny.
- **1.1.0 — 2026-10-14:** lokálna kontrola osobných údajov pred odoslaním (`FFF.pii`), indikátor „čo opúšťa zariadenie”, voliteľná lokálna história s vyhľadávaním (`FFF.search`), šifrovaná kópia `.fff.json` (`FFF.bundle`), štítok transparentnosti; testy v `tests/fff-r8.test.mjs`.
- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii
- **11. október 2026 (kolo 7)** — v paneli API kľúčov bezpečnostná poznámka už nezobrazuje doslovne `<strong>NOT</strong>` (značky HTML boli z textu odstránené v 7 jazykoch); hlavička „🤖 AI modely” v bočnom paneli a odznaky „N modelov (cache/live)” sa teraz pri zmene jazyka prekladajú; popisky špecifikácií modelov („Najrýchlejší”, „Uvažovanie”, „Programovanie” atď.) sú preložené do EN/FR/IT/ES/PT/DE; príručky poskytovateľov v Nastaveniach sa v jazykoch inak než RO zobrazujú po anglicky (nie po rumunsky); CSP si ponecháva prepočítaný hash. Právne texty sa nemenili. 0 chýb, axe 0 porušení pri 1280×800 a 360×740.
- **11. október 2026 (druhý zásah)** — 112 vložených atribútov `on*` (85 odlišných obslužných funkcií) bolo nahradených delegovaným dispečerom na úrovni `body` a CSP už nemá `'unsafe-inline'` v `script-src` (hash `sha256`); rovnosť správania bola overená automaticky na 12 stavoch aplikácie (viac ako 6 800 udalostí spustených na starej a novej verzii, rovnaké volania a argumenty, 0 rozdielov) a pri aktívnom CSP (0 chýb, 0 porušení). Katalóg modelov sa teraz pri zmene jazyka znova zostavuje (popisky „beží v prehliadači”, „Lokálne v prehliadači”, skupiny uvažovania už nezostávajú v starom jazyku), príručky poskytovateľov v Nastaveniach majú anglický preklad (v ostatných jazykoch zostávajú v rumunčine), popisok a aria-label miniaplikácie podpory sú preložené do 7 jazykov a ponuky skúšobných kreditov v príručkách OpenAI/Anthropic sú formulované ako premenné („skontrolujte na stránke”), nie ako sľuby.
- **11. október 2026** — uvítacia obrazovka sa znova generuje pri zmene jazyka (predtým zostávala v rumunčine v anglickom/francúzskom atď. rozhraní); banner už neuvádza rýchlo zastarávajúce modely (GPT-4, Llama 70B, DeepSeek R1…); príručka DuckDuckGo je datovaná a nesie upozornenie o vyradených modeloch; datovaná poznámka v „Preskúmať” o zmene bezplatných plánov; jasná správa „ste offline” (7 jazykov) namiesto sieťovej chyby, keď vyberiete model, ktorý potrebuje internet; na 360 px už nie je horizontálne pretekanie (horný panel, stránka Legal).
- Prístupnosť: obsah je v `main` (vrátane stránky Legal), vizuálne skrytý nadpis `h1`, opravené poradie nadpisov, miniaplikácia podpory má rolu `complementary`; axe-core: 0 porušení pri 1280×800 a 360×740 na stránkach Chat, Explore, Tips a Legal. 113 vložených atribútov `onclick`/`onchange` zostalo (CSP povoľuje `'unsafe-inline'`; ich refaktoring by bol bez rozsiahlych regresných testov riskantný). Aplikácia nemá číslo verzie.
