# AI Liber — Sztuczna inteligencja dla każdego

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.4.4 · **Ostatnia aktualizacja:** 22 listopada 2026

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Status:** stabilna (2.2.0). Opcjonalne szyfrowanie kluczy API hasłem jest nowością i **nie zostało zaudytowane przez stronę trzecią**.

**Offline:** częściowo. Interfejs i dołączone biblioteki ładują się offline po pierwszej wizycie (service worker); każda odpowiedź czatu wymaga połączenia sieciowego z wybranym dostawcą, z wyjątkiem lokalnych serwerów Ollama / LM Studio oraz modelu WebLLM po jego pobraniu.

Czatuj z darmowymi modelami sztucznej inteligencji lub z własnymi kluczami API, a do tego przewodnik po najlepszych darmowych AI, w jednym pliku HTML.

**Aplikacja na żywo:** https://chiuta.github.io/AI-Liber/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

AI Liber to aplikacja w jednym pliku (`index.html`), która oferuje jeden interfejs czatu dla wielu dostawców modeli językowych: darmowe usługi bez konta (na przykład Pollinations, DuckDuckGo AI Chat, AI Horde), usługi z własnym kluczem API (OpenAI, Anthropic, Gemini, Groq, Mistral, OpenRouter, Perplexity), serwery lokalne (Ollama, LM Studio) oraz model uruchamiany bezpośrednio w przeglądarce przez WebLLM. Zawiera także sekcję z katalogiem darmowych AI, quiz i pomysły na prompty.

## Funkcje

- Czat z wyborem modelu/dostawcy, wysyłanie przyciskiem „➤ Send”, zatrzymywanie trwającego żądania.
- Pasek formatowania Markdown (pogrubienie, kursywa, przekreślenie, kod, lista, cytat, tabela itd.).
- Panel „Configure API keys” dla dostawców wymagających klucza; klucze są przechowywane lokalnie, zaciemnione za pomocą AES-GCM (aplikacja wyraźnie ostrzega, że nie jest to silne szyfrowanie).
- Przycisk „Check & update models” do odświeżania listy modeli.
- Obsługa lokalnych serwerów Ollama (`localhost:11434`) i LM Studio (`localhost:1234`) oraz lokalnego modelu w przeglądarce (WebLLM).
- Katalog „Best free AIs”, z filtrowaniem według kategorii (Chat, Research, Images, AI Video, Media, Code, Writing, Productivity, Creative) oraz według „No account” / „Local (browser)”.
- Dolny panel z „⚡ Quick ideas” (prompty), „🧠 AI Quiz” i „⌨️ Shortcuts”.
- Interfejs w 8 językach: rumuńskim, angielskim, francuskim, niemieckim, hiszpańskim, portugalskim, włoskim, węgierskim.
- Teksty dotyczące prywatności (RODO), regulamin i informacje o plikach cookie/pamięci lokalnej, w każdym języku.

## Funkcje prywatności (od wersji 1.1.0)

- **Lokalne sprawdzanie danych osobowych przed wysłaniem** (`FFF.pii`): gdy wiadomość ma trafić do usługi zewnętrznej (Pollinations, DuckDuckGo, AI Horde, usługi z kluczem API), aplikacja lokalnie szuka adresów e-mail, numerów telefonów, IBAN-ów (mod 97), CNP (cyfra kontrolna), kart (Luhn), adresów IP, kluczy/tokenów. Jeśli coś znajdzie, nic nie wysyła, dopóki nie wybierzesz: „Mask the ticked items and continue”, „Continue without masking” lub „Cancel” (tekst pozostaje w polu). Można to wyłączyć w panelu bocznym (preferencja jest zapamiętywana). Dla modeli lokalnych (WebLLM, Ollama, LM Studio) okno dialogowe nie jest pokazywane, ponieważ tekst nie opuszcza komputera.
- **Wskaźnik „What leaves this device”** obok wyboru modelu: „Local: messages stay in the browser” (WebLLM), „Local: messages go only to the server on this computer” (Ollama/LM Studio) lub „Messages go to <host>” (usługi zewnętrzne). Dla WebLLM wskaźnik precyzuje, że pliki modelu są pobierane z sieci przy pierwszym użyciu, ale Twój tekst nie opuszcza urządzenia.
- **Opcjonalna lokalna historia rozmów (domyślnie wyłączona):** jeśli zaznaczysz „Save conversations on this device”, rozmowy są przechowywane w `localStorage` (klucze `ai-liber.conv`, `ai-liber.hist`), w razie potrzeby z zamaskowanymi danymi osobowymi (przycisk „Search for personal data in the history”). Panel „🗂 Local history” ma lokalne wyszukiwanie według znaczenia (`FFF.search`: BM25, znaki diakrytyczne, formy pokrewne, wyróżnione fragmenty), wznawianie rozmowy w czacie, usuwanie pojedynczych rozmów, eksport do Markdown.
- **Zaszyfrowana kopia historii** za pośrednictwem etykiety przejrzystości (Export encrypted, hasło). Klucze API i sekret sesji **nie są** zawarte w kopii (zweryfikowano testem).

### Ograniczenia
- Wykrywanie danych osobowych ma charakter heurystyczny (imiona i nazwiska oraz adresy mają niską pewność). Nie gwarantuje braku danych wrażliwych.
- Maskowanie dotyczy tekstu w polu wiadomości, a nie plików już przesłanych do czatu.
- Historia ma limit rozmiaru; po jego przekroczeniu najstarsze rozmowy są usuwane (z komunikatem).

**Zestaw FFF.** Z `fff-kit` (wklejonego do `index.html`, bez sieci) używane są moduły `core, label, bundle, pii, search`: etykieta przejrzystości (naciśnij wersję w stopce), eksport/import/usuwanie `.fff.json` z opcjonalnym szyfrowaniem AES-GCM + PBKDF2, lokalne wykrywanie danych osobowych i lokalne wyszukiwanie BM25. Polityka CSP **nie została zmieniona** w stosunku do poprzedniej wersji, poza skrótami `sha256` skryptów inline (nowe style znajdują się w `<style>`, objętym już istniejącym `style-src 'unsafe-inline'`; nie dodano żadnego nowego hosta). Tłumaczenia nowych tekstów na fr/it/es/pt/hu/de są automatyczne i **nie zostały zweryfikowane przez native speakerów**. Wykrywanie danych osobowych jest heurystyczne: może coś pominąć lub błędnie oznaczyć; nie zastępuje Twojej własnej kontroli.

## Instrukcja obsługi

1. Otwórz aplikację i wybierz język w selektorze języka (Romanian, English, Français, Deutsch, Español, Português, Italiano, Magyar).
2. Wybierz model z listy. Modele oznaczone „No account” nie wymagają klucza.
3. Dla dostawcy z kluczem: naciśnij „⚙️ Configure API keys”, wpisz klucz wybranego dostawcy i zamknij okno.
4. Wpisz wiadomość w polu tekstowym i naciśnij Enter lub „➤ Send”. Shift+Enter wstawia nowy wiersz.
5. Formatowanie: Ctrl+B (pogrubienie), Ctrl+I (kursywa), Ctrl+Z (cofnij); Esc zamyka okna; ↑↓ nawigują po liście modeli.
6. Dla modeli lokalnych: uruchom Ollama poleceniem `OLLAMA_ORIGINS=* ollama serve` lub serwer LM Studio na porcie 1234, a następnie wybierz model lokalny.
7. Użyj „⚡ Quick ideas”, „🧠 AI Quiz” lub sekcji „Best free AIs” jako inspiracji i do odkrywania usług.
8. Aby usunąć dane, skorzystaj z opcji opisanych w oknie prywatności lub wyczyść dane witryny w przeglądarce.

## Prywatność i sieć

Aplikacja **nie jest ściśle offline**: czat działa wyłącznie przez łączenie się z wybranymi przez Ciebie usługami.

- **Trwałość kluczy API:** klucze są szyfrowane (AES-GCM) losowym sekretem przechowywanym w `sessionStorage`; w praktyce przetrwają ponowne załadowanie tej samej karty, ale **nie nową kartę ani ponowne uruchomienie przeglądarki** (sekret zostaje utracony, zaszyfrowane klucze pozostają nieczytelne w `localStorage`), więc trzeba je wprowadzić ponownie. Zweryfikowano testem (przeładowanie: klucz pozostaje; nowa karta: pusto).
- **Pamięć lokalna (localStorage):** język (`ai-liber.lang`), zaciemnione klucze API (`ai-liber.aik.enc_*`, `ai-liber.aik.*`) z solą (`ai-liber.ksalt`), lokalna lista modeli, które zwróciły błąd 404 (`ai-liber.404`), preferencja interfejsu (`ai-liber.sbw`), opcja automatycznej aktualizacji listy modeli (`ai-liber.pollauto`, tylko jeśli ją zaznaczysz). W `sessionStorage`: sekret sesji (`ailib_ssec`). Ponadto: preferencja sprawdzania danych osobowych (`ai-liber.piiguard`) oraz, tylko jeśli zaznaczysz opcję, lokalna historia (`ai-liber.hist`, `ai-liber.conv`).
- **Przy ładowaniu strony:** do Pollinations nie jest wysyłane żadne automatyczne żądanie. Aktualna lista modeli (`https://text.pollinations.ai/models`) jest pobierana tylko wtedy, gdy naciśniesz „Reload Pollinations models” / „Check & update models” lub wyraźnie zaznaczysz w panelu bocznym „Automatically update the list at startup” (opt-in, domyślnie wyłączone; preferencja jest zapisywana w `ai-liber.pollauto`). Do tego czasu używany jest lokalny katalog zawarty na stronie. Gdy odpowiedź zawiera wzory (`$…$`), KaTeX jest ładowany z `vendor/` (to samo źródło, z kontrolą integralności SRI).
- **Hosty zewnętrzne, z którymi następuje połączenie, wyłącznie po Twojej akcji (wysłanie wiadomości, ponowne załadowanie listy, włączenie WebLLM):** `text.pollinations.ai`, `auth.pollinations.ai` (Pollinations); `duckduckgo.com` (DuckDuckGo AI Chat); `aihorde.net` (AI Horde); `api.openai.com`, `api.anthropic.com`, `generativelanguage.googleapis.com`, `api.perplexity.ai` oraz API innych dostawców, tylko jeśli używasz odpowiedniego klucza; `raw.githubusercontent.com/mlc-ai/binary-mlc-llm-libs/00fe7a40e57e5e8eb9fef87526a4bf28ad5846c0/` (biblioteka modelu `.wasm`, przypięty commit, weryfikowana przez WebLLM za pomocą SHA-256 SRI; tylko gdy włączysz model w przeglądarce) oraz `huggingface.co/mlc-ai/` (+ `*.huggingface.co`, `*.hf.co`) dla wag, które nie mają przypiętego skrótu. Sam WebLLM (`@mlc-ai/web-llm@0.2.84`) znajduje się w `vendor/`, a nie w CDN.
- Twoje wiadomości są wysyłane do wybranego dostawcy; obowiązują jego zasady. Klucze są wysyłane wyłącznie do dostawcy, do którego należą.
- Pliki przesłane do czatu są przetwarzane lokalnie w przeglądarce (`vendor/mammoth.browser.min.js` dla .docx, `vendor/pdfjs/` dla PDF), ale wyodrębniony tekst trafia do wybranego dostawcy wraz z wiadomością. Katalogi zawierają linki zewnętrzne (wyłącznie nawigacja, po kliknięciu).
- **CSP:** skrypt inline jest dozwolony tylko przez skrót `sha256` (brak `'unsafe-inline'` w `script-src`); zdarzenia UI obsługuje delegowany dyspozytor (`data-onclick`, `data-onchange`, `data-oninput`, `data-onkeydown` + `data-arg`), bez atrybutów inline `on*`. **Po każdej zmianie skryptu przelicz skrót w meta CSP.** `script-src` dopuszcza tylko `'self'` (oraz skrót inline): WebLLM, KaTeX, pdf.js i mammoth są ładowane z `vendor/`; żaden host CDN nie jest dozwolony. Zobacz `NOTICE.md`.
- Serwery lokalne (`localhost`) są kontaktowane tylko wtedy, gdy je wybierzesz; ze stron HTTPS przeglądarka może blokować wywołania `http://localhost` (mieszana zawartość).

## Szyfrowanie kluczy API hasłem (od wersji 2.1.0, opcjonalne)

W oknie „⚙️ API keys” znajduje się karta „Password protection”. **Domyślnie wyłączona**: klucze działają dokładnie jak dotychczas (zaciemnione za pomocą AES-GCM, sekret w `sessionStorage`).

- Po włączeniu klucze płatnych dostawców dostępne w danej chwili w sesji są szyfrowane za pomocą **AES-256-GCM**, kluczem wyprowadzonym z Twojego hasła przez **PBKDF2-SHA256, 600 000 iteracji i losową 16-bajtową sól**, i zapisywane jako jedna koperta w `ai-liber.aik.vault`. Stare wpisy są usuwane dopiero po pomyślnym odczytaniu i odszyfrowaniu koperty (migracja bez strat). „Turn off protection” robi odwrotnie po potwierdzeniu hasła.
- Aplikacja prosi o hasło przy otwarciu (możesz zamknąć okno; klucze pozostaną wtedy niedostępne), a klucze są następnie przechowywane wyłącznie w pamięci. „Lock now” usuwa je z pamięci.
- **Uczciwe ograniczenia:** komponent jest mały i **nie został zaudytowany przez stronę trzecią**; hasła nie można odzyskać (jeśli je zapomnisz, wprowadź klucze ponownie); nie chroni przed złośliwym skryptem ani rozszerzeniem przeglądarki działającym na stronie, gdy klucze są odblokowane; krótkie hasło można odgadnąć offline. Tekst interfejsu karty istnieje po rumuńsku i angielsku (pozostałe języki wracają do angielskiego).
- Testy: `node tests/keyvault-core.test.mjs` (WebCrypto w Node: pełny cykl, błędne hasło, manipulacja, iteracje) oraz `node tests/keyvault-ui.test.mjs` (przeglądarka headless: włączenie, przeładowanie, odblokowanie, dodanie klucza, wyłączenie).
- Języki: karta i okna dialogowe są dostępne we wszystkich 8 językach interfejsu (RO i EN napisane ręcznie; FR/IT/ES/PT/DE/HU to **tłumaczenia maszynowe niezweryfikowane przez native speakerów**). Test: `node tests/keyvault-i18n.test.mjs`.

## AI Liber a Nexus fără frontiere

Oba to czatowe front-endy w jednym pliku i pokrywają się w części „czat z własnym kluczem API”; są celowo utrzymywane osobno.

| | AI Liber | Nexus fără frontiere |
|---|---|---|
| Cel | Brama dla każdego: darmowe modele bez konta, przewodnik po darmowych AI, quiz, pomysły na prompty | Narzędzie robocze dla osób, które już mają klucze: agenci, przepływy krokowe, własni agenci |
| Usługi bez konta / darmowe | Tak (Pollinations, DuckDuckGo, AI Horde) | Nie: wymagany jest klucz (lub lokalny endpoint) |
| Model w przeglądarce (WebLLM) i lokalne Ollama / LM Studio | Tak | Endpointy lokalne tylko przez „Custom” |
| Agenci i przepływy agentów | Nie | Tak |
| Dostawcy | OpenAI, Anthropic, Gemini, Groq, Mistral, OpenRouter, Perplexity i inni | Anthropic, OpenAI, Google oraz „Custom” (zgodny z OpenAI) |

Zobacz także: https://chiuta.github.io/Nexus-fara-frontiere/

## Ograniczenia

Odpowiedzi AI mogą być błędne; aplikacja wyświetla pod polem wiadomości ostrzeżenie „AI can make mistakes. For medical/legal/financial info — consult a specialist” (w języku interfejsu). Wiadomości są przetwarzane przez wybranych dostawców zgodnie z ich zasadami.

## Uruchamianie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce. Interfejs, katalog, quiz i przewodniki działają bez internetu; do każdej odpowiedzi czatu potrzebne jest połączenie z wybranym dostawcą (lub z lokalnym serwerem Ollama/LM Studio uruchomionym na Twoim komputerze).

## Licencja

MIT — zobacz plik LICENSE

## Audyt

Audyt: 2026-10-10 (runda 2: 2026-10-11) — `fetchPollModels()` jest teraz opt-in (nie uruchamia się już przy starcie ani przy `visibilitychange` bez Twojej zgody); komunikat w interfejsie o kluczach wyraźnie mówi, że działają tylko przez czas sesji karty; KaTeX z cdn.jsdelivr.net (index.html:~7063). Renderowanie Markdown w odpowiedziach AI jest chronione przed XSS (testowane z `<img onerror>`, `javascript:`, wstrzykniętymi atrybutami w href, wzorami). Poprawki kontrastu i fokusu.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikacja jest oferowana w duchu ruchu trade-free TROM (trom.tf); dobrowolne wsparcie jest opcjonalne.

## Podsumowanie

AI Liber to czatowy front-end w jednym pliku HTML dla darmowych usług AI bez konta, API z własnym kluczem, lokalnych serwerów Ollama/LM Studio i modelu WebLLM w przeglądarce, a także katalog darmowych narzędzi AI, quiz i pomysły na prompty. 8 języków interfejsu. Klucze są przechowywane w localStorage (zaciemnione AES-GCM, nie jest to silne szyfrowanie). Czat wymaga dostępu do internetu do wybranego dostawcy. Licencja MIT.

## Źródła zweryfikowane 02.11.2026
- Anthropic (https://platform.claude.com/docs/en/about-claude/models/overview oraz .../model-deprecations): `claude-sonnet-4-20250514` wycofany (15 czerwca 2026) -> `claude-sonnet-5-5`; `claude-opus-4-6` -> `claude-opus-5-5`; `claude-haiku-4-5-20251001` zachowany (nadal aktywny).
- OpenAI (https://developers.openai.com/api/docs/deprecations): `o1-mini` wycofany 27 października 2025 -> `gpt-5.6-sol` (zamiennik wskazany przez OpenAI dla o3-mini); `gpt-4o` i `gpt-4o-mini` zachowane (wyłączenie zaplanowane na 14 stycznia 2027).
- Google (https://ai.google.dev/gemini-api/docs/deprecations): `gemini-2.0-flash` wyłączony (1 czerwca 2026) -> `gemini-3.6-flash`; `gemini-1.5-pro` nie jest już wymieniony -> `gemini-3.8-flash`.
- Groq (https://console.groq.com/docs/deprecations): `llama-3.3-70b-versatile` wyłączony 16 sierpnia 2026 -> `openai/gpt-oss-120b`; `mixtral-8x7b-32768` wyłączony 20 marca 2025 -> `qwen/qwen3.8-27b`.
- Perplexity: `llama-3.1-sonar-large-128k-online` wycofany -> `sonar-pro` (https://community.perplexity.ai/t/seeking-alternatives-for-llama-3-1-sonar-large-128k-online-after-february-22-2025/104).
- DuckDuckGo AI Chat: lista darmowych modeli z https://duckduckgo.com/duckduckgo-help-pages/duckai/chat-models (tekst w aplikacji zaktualizowany); identyfikatory API DuckDuckGo zapisane na stałe w aplikacji nie mogą być zweryfikowane i pozostawiono je bez zmian.
- Katalog narzędzi: usunięto Tome (produkt zamknięty 30 kwietnia 2025); Ollama -> https://ollama.com; darmowy ChatGPT = model GPT Luna (Engadget, sierpień 2026); Meta AI działa na Muse Spark; Playground: 10 obrazów co 3 godziny, domena playground.com.
- Niezweryfikowane: identyfikatory „:free” w OpenRouter, katalog i limity Pollinations (źródła są sprzeczne), większość pozostałych wpisów katalogu.

## Źródła zweryfikowane 11.10.2026
- DuckDuckGo AI Chat (duck.ai), darmowe modele bez konta: TechRadar, „Duck.ai by DuckDuckGo review”, 13 lipca 2026 (https://techradar.com/pro/duck-ai-review): Claude 4.5 Haiku, GPT-4o mini, GPT-5 mini, gpt-oss-120b, Llama 4 Scout, Mistral Small 3 24B. Modele zapisane na stałe w aplikacji dla DuckDuckGo (Claude 3 Haiku, Llama 3.1 70B, Mixtral 8x7B, o3-mini) mogły zostać wycofane; identyfikatorów API DuckDuckGo nie można zweryfikować bez sieci i nie zostały zmienione (aplikacja ma „Check & update models” oraz listę modeli zwracających 404).
- Pollinations (tekst, bez klucza, ~1 żądanie/15 s anonimowo, opcjonalny darmowy klucz): https://free-llm.com/provider/pollinations-ai (strona zaktualizowana w październiku 2026).
- Teksty prawne (wersja „v1.0 · 12 kwietnia 2026”) nie zostały zmodyfikowane w tej rundzie; ich data jest decyzją autora i nie została zmieniona.

## Historia / Dziennik zmian

### 2.0.0 — 2026-10-26
- Nowe **Model lab** (🧪 w panelu bocznym i na górnym pasku): wyślij to samo pytanie do kilku modeli kolejno i porównaj czas do pierwszego tokenu, czas całkowity, znaki/s oraz (tylko Chrome) zmianę sterty JS zmierzoną na tym urządzeniu; profil prywatności każdego modelu (zostaje w przeglądarce / tylko Twój serwer lokalny / który host zewnętrzny), lokalny rejestr z medianami dla modeli i Twoimi preferowanymi odpowiedziami, eksport JSON/CSV. Obowiązuje ta sama zgoda dla usług zewnętrznych bez klucza i to samo sprawdzanie danych osobowych co w czacie. Niemierzone: pamięć GPU/RAM modelu (przeglądarki jej nie udostępniają).

### 1.4.9 — 2026-10-23
- Klucze pamięci mają teraz prefiks aplikacji (`ai-liber.*`); istniejące dane (język, historia, zaszyfrowane klucze API, sól) są migrowane automatycznie przy starcie, a stare kopie `.fff.json` nadal można importować.
- fff-kit 1.2.0: naprawiono pamięć bez prefiksu
- Szybkie prompty: brakującą kategorię „Productivity” dodano po francusku, niemiecku, hiszpańsku, portugalsku i włosku (parytet językowy).

### 1.4.7 — 2026-10-22
- Ładowanie bibliotek nie ufa już CDN: WebLLM 0.2.84 (i KaTeX 0.16.9) znajdują się w `vendor/` i są ładowane z tego samego źródła; biblioteki modeli (`.wasm`) pochodzą z przypiętego commita `binary-mlc-llm-libs` i są weryfikowane przez SHA-256 SRI (odrzucane przy niezgodności). CSP nie dopuszcza już `esm.run`, `cdn.jsdelivr.net` ani całego `raw.githubusercontent.com`.
- Identyfikatory modeli Gemma 2 odpowiadają teraz WebLLM 0.2.84 (`gemma-2-*-it-q4f16_1-MLC`). Nowy `NOTICE.md`. Dodany rozmiar: ~6,4 MB.

- 1.4.6 — 2026-10-22: fff-kit 1.1.4: obszary dotyku i minimalny rozmiar tekstu
- 1.4.5 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem
- 1.4.4 — 2026-10-22: Okno zgody przed pierwszą wiadomością do zewnętrznej usługi bez klucza (Pollinations, DuckDuckGo, AI Horde); potwierdzenie usunięcia modelu używa okna na stronie zamiast window.confirm; tekst ≥ 12 px i większe pola wyboru na urządzeniach mobilnych.

- 1.4.3 — 2026-10-22: **poprawka**: nazwy AI Horde i modeli lokalnych (LM Studio, Ollama) oraz karta AI Horde w siatce Explore podążają teraz za wybranym językiem.
- **1.4.2 (22 października 2026):** Tytuł strony podąża teraz za językiem interfejsu; etykiety listy modeli i katalog Explore są przy starcie odbudowywane w zapisanym języku (wcześniej po przeładowaniu pozostawały po rumuńsku); tekst okna sprawdzania modeli został przetłumaczony.
- **1.4.1 — 2026-10-19:** sprawdzanie danych osobowych przed wysłaniem, wskaźnik „what leaves” i opcjonalna lokalna historia opisane powyżej (wprowadzone w 1.1.0) są obecne w bieżącej wersji: zostały omyłkowo usunięte przy wcześniejszym porządkowaniu i zaimplementowane ponownie z tym samym zachowaniem i nowymi testami (`tests/fff-r8.test.mjs`). Interfejs (wraz z opisami modeli) jest dostępny w 8 językach, w tym po węgiersku.
- **1.1.0 — 2026-10-14:** lokalne sprawdzanie danych osobowych przed wysłaniem (`FFF.pii`), wskaźnik „what leaves”, opcjonalna przeszukiwalna lokalna historia (`FFF.search`), zaszyfrowana kopia `.fff.json` (`FFF.bundle`), etykieta przejrzystości; testy w `tests/fff-r8.test.mjs`.
- 1.0.0 — 2026-10-12: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji
- **11 października 2026 (runda 7)** — w panelu kluczy API uwaga o bezpieczeństwie nie wyświetla już dosłownego `<strong>NOT</strong>` (tagi HTML zostały usunięte z tekstu w 7 językach); nagłówek „🤖 AI Models” w panelu bocznym i znaczniki „N models (cache/live)” są teraz tłumaczone przy zmianie języka; etykiety specyfikacji modeli („Fastest”, „Reasoning”, „Programming” itd.) przetłumaczono na EN/FR/IT/ES/PT/DE; przewodniki po dostawcach w Ustawieniach pojawiają się po angielsku (nie po rumuńsku) w językach innych niż RO; CSP zachowuje przeliczony skrót. Teksty prawne nie zostały zmodyfikowane. 0 błędów, axe 0 naruszeń przy 1280×800 i 360×740.
- **11 października 2026 (druga interwencja)** — 112 atrybutów inline `on*` (85 różnych handlerów) zastąpiono delegowanym dyspozytorem na poziomie `body`, a CSP nie ma już `'unsafe-inline'` w `script-src` (skrót `sha256`); zgodność zachowania zweryfikowano automatycznie w 12 stanach aplikacji (ponad 6800 zdarzeń wywołanych na starej i nowej wersji, te same wywołania i argumenty, 0 różnic) oraz przy aktywnym CSP (0 błędów, 0 naruszeń). Katalog modeli jest teraz odbudowywany przy zmianie języka (etykiety „runs in the browser”, „Local in browser”, grupy reasoning nie pozostają już w starym języku), przewodniki po dostawcach w Ustawieniach mają angielskie tłumaczenie (w pozostałych językach pozostają po rumuńsku), etykieta i aria-label widżetu wsparcia zostały przetłumaczone na 7 języków, a oferty kredytów próbnych w przewodnikach OpenAI/Anthropic są sformułowane jako zmienne („sprawdź stronę”), a nie jako obietnice.
- **11 października 2026** — ekran powitalny jest generowany ponownie przy zmianie języka (wcześniej pozostawał po rumuńsku w interfejsie angielskim/francuskim itd.); baner nie wymienia już modeli ulotnych (GPT-4, Llama 70B, DeepSeek R1…); przewodnik DuckDuckGo jest datowany i zawiera ostrzeżenie o wycofanych modelach; datowana uwaga w „Explore” o zmieniających się darmowych planach; wyraźny komunikat „jesteś offline” (7 języków) zamiast błędu sieci, gdy wybierzesz model wymagający internetu; przy 360 px nie ma już poziomych przepełnień (górny pasek, strona Legal).
- Dostępność: treść znajduje się w `main` (łącznie ze stroną Legal), wizualnie ukryty nagłówek `h1`, poprawiona kolejność nagłówków, widżet wsparcia ma rolę `complementary`; axe-core: 0 naruszeń przy 1280×800 i 360×740 na stronach Chat, Explore, Tips i Legal. 113 atrybutów inline `onclick`/`onchange` pozostało (CSP dopuszcza `'unsafe-inline'`; ich refaktoryzacja bez obszernych testów regresji byłaby ryzykowna). Aplikacja nie ma numeru wersji.
