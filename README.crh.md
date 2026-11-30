# AI Liber — Er kes içün suniy aqıl

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Nusha:** 2.4.4 · **Soñki yañartma:** 2026-11-22

Yüzey tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Hal:** qararlı (2.2.0). API açarlarını parol ile isteñe bağlı şifrelev yañıdır ve **üçünci tarafnen teşkerilmegen**.

**Oflayn:** qısmen. Yüzey ve toplamğa kirsetilgen kitaphaneler birinci ziyaretten soñra oflayn yüklenir (service worker); yerli Ollama / LM Studio serverlerinden ve bir kere endirilgen WebLLM modelinden ğayrı, er bir sohbet cevabı sayılğan provayderge şebeke bağlantısını talap eter.

Parasız suniy aqıl modelleri ile yaki öz API açarlarıñız ile sohbet etiñiz, ayrıca eñ yahşı parasız suniy aqıllar boyunca rehber, bir tek HTML dosyasında.

**Canlı ilova:** https://chiuta.github.io/AI-Liber/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

AI Liber — bir tek dosyalı (`index.html`) ilova olıp, bir çoq til modeli provayderlerine bir sohbet yüzeyini teklif eter: hesapsız parasız hızmetler (meselâ Pollinations, DuckDuckGo AI Chat, AI Horde), öz API açarıñız ile hızmetler (OpenAI, Anthropic, Gemini, Groq, Mistral, OpenRouter, Perplexity), yerli serverler (Ollama, LM Studio) ve WebLLM vasıtasınen bizzat brauzerde işlegen bir model. Bundan ğayrı, parasız suniy aqıllar katalogı, bir viktorina ve prompt fikirleri bölümini de ihtiva eter.

## İmkânlar

- Model/provayder saylayıcısı ile sohbet, "➤ Yibermek" töğmesi ile yiberüv, devam etken suramnı toqtatuv.
- Markdown formatlav çubuğı (qalın, italik, üstü çizilgen, kod, cedvel, alıntı, tablisa ve ilâh.).
- Açar talap etken provayderler içün "API açarlarını sazla" paneli; açarlar yerli saqlanır ve AES-GCM ile gizlenir (ilova bunıñ küçlü şifrelev olmağanını açıq ihtar eter).
- Model cedvelini yañartmaq içün "Modelleri teşker ve yañart" töğmesi.
- Yerli Ollama serverleri (`localhost:11434`) ve LM Studio (`localhost:1234`) ile brauzer içindeki yerli model (WebLLM) desteği.
- Kategoriya (Sohbet, Araştırma, Resimler, Suniy Aqıl Video, Media, Kod, Yazuv, Verimlilik, Yaratıcı) ve "Hesapsız" / "Yerli (brauzer)" boyunca süzülebilgen "Eñ yahşı parasız suniy aqıllar" katalogı.
- "⚡ Tez fikirler" (promptlar), "🧠 Suniy Aqıl Viktorinası" ve "⌨️ Qısqa yollar" olğan alt panel.
- 8 tilde yüzey: romence, inglizce, fransuzca, almanca, ispanca, portugalca, italyanca, macarca.
- Gizlilik metinleri (GDPR), şartlar ve cookie'ler/yerli saqlav aqqında malümat, er bir tilde.

## Gizlilik imkânları (1.1.0 evelinden berli)

- **Yiberüvden evel şahsiy malümat içün yerli teşkerüv** (`FFF.pii`): xaber haricî hızmetke (Pollinations, DuckDuckGo, AI Horde, API açarlı hızmetler) ketmege azır olğanda ilova yerli olaraq e-postalarnı, telefon nomeralarını, IBAN'larnı (mod 97), CNP'lerni (kontrol raqamı), kartlarnı (Luhn), IP'lerni, açarlarnı/tokenlerni qıdırır. Bir şey tapsa, siz saylağanıñızğa qadar hiç bir şey yibermez: "Belgilengenlerni maskele ve devam et", "Maskelemey devam et" yaki "Ret et" (metin sahada qalır). Yan panelden ayırıla bilir (tercih saqlanır). Yerli modeller içün (WebLLM, Ollama, LM Studio) metin kompyuterden çıqmağanı sebebinden diyalog körsetilmez.
- Model saylayıcısınıñ yanında **"Bu cihazdan ne çıqa" köstergisi**: "Yerli: xaberler brauzerde qalır" (WebLLM), "Yerli: xaberler faqat bu kompyuterdeki serverge kete" (Ollama/LM Studio) yaki "Xaberler <host> adresine kete" (haricî hızmetler). WebLLM içün köstergi, model dosyalarınıñ birinci qullanuvda şebekeden endirilgenini, amma metniñizniñ çıqmağanını kösterir.
- **İsteñe bağlı yerli sohbet tarihı (ögbaşta öçük):** "Sohbetlerni bu cihazda saqla" ni belgilesañız, sohbetler `localStorage` içinde (`ai-liber.conv`, `ai-liber.hist` açarları) saqlanır, istesañız şahsiy malümat maskelengen olaraq ("Tarihta şahsiy malümat qıdır" töğmesi). "🗂 Yerli tarih" panelinde manası boyunca yerli qıdıruv (`FFF.search`: BM25, diakritikler, yaqın şekiller, ayırılğan parçalar), sohbetni sohbette devam ettirüv, er sohbet boyunca silüv, Markdown eksport bar.
- Şeffaflıq etiketi vasıtasınen **tarihnıñ şifrelengen nusıası** (Şifrelengen eksport, parol). API açarları ve sessiya sırrı nusıağa **kirsetilmeydi** (bir sınav ile teşkerilgen).

### Çekler
- Şahsiy malümatnıñ tapılması evristikdir (hususiy adlar ve adreslerde ışanç aşağıdır). Hassas malümatnıñ yoqluğını kafilet bermez.
- Maskelev xaber sahasındaki metinge tatbıq etilir, sohbetke evelden yüklengen dosyalarğa tatbıq etilmez.
- Tarihnıñ ölçü çegi bar; aşılğanda eñ eski sohbetler silinir (bir xaber ile).

**FFF toplamı.** `fff-kit` ten (`index.html` ge yapıştırılğan, şebekesiz) `core, label, bundle, pii, search` modülleri qullanılır: şeffaflıq etiketi (altlıqtaki nushağa basıñız), isteñe bağlı AES-GCM + PBKDF2 şifrelev ile `.fff.json` eksport/import/silüv, yerli şahsiy malümat tapuv ve yerli BM25 qıdıruv. CSP siyaseti evelki nushadan, inline skriptlerniñ `sha256` hashlerinden ğayrı, **deñiştirilmegen** (yañı stiller `<style>` içindedir, evelden bar olğan `style-src 'unsafe-inline'` ile qaplanğan; yañı host qoşulmadı). Yañı metinlerniñ fr/it/es/pt/hu/de tercimeleri avtomatikdir ve **ana tilini bilgenlernen teşkerilmegen**. Şahsiy malümat tapuv evristikdir: bir şeyni qaçırabilir yaki yañlış belgilei bilir; öz teşkerüviñizniñ yerini tutmaz.

## Qullanıcı rehberi

1. İlovanı açıñız ve til saylayıcısından tilni saylañız (Română, English, Français, Deutsch, Español, Português, Italiano, Magyar).
2. Cedveldan bir model saylañız. "Hesapsız" ile belgilengen modeller açar talap etmez.
3. Açarlı provayder içün: "⚙️ API açarlarını sazla" ğa basıñız, istegen provayderiñizniñ açarını kirsetiñiz ve penceryni qapatıñız.
4. Xaberni metin sahasına yazıñız ve Enter'ge yaki "➤ Yibermek" ke basıñız. Shift+Enter yañı satır qoşar.
5. Formatlav: Ctrl+B (qalın), Ctrl+I (italik), Ctrl+Z (keri al); Esc pencerelerni qapatır; ↑↓ model cedvelinde yürer.
6. Yerli modeller içün: Ollama'nı `OLLAMA_ORIGINS=* ollama serve` ile yaki LM Studio serverini 1234 portunda başlatıñız, soñra yerli modelni saylañız.
7. İlham almaq ve hızmetlerni keşf etmek içün "⚡ Tez fikirler", "🧠 Suniy Aqıl Viktorinası" yaki "Eñ yahşı parasız suniy aqıllar" bölümini qullanıñız.
8. Malümatnı silmek içün gizlilik penceresinde tasvirlengen imkânlarnı qullanıñız yaki brauzerde saytnıñ malümatını arıtıñız.

## Gizlilik ve şebeke

İlova **qatı oflayn degildir**: sohbet yalıñız siz saylağan hızmetlerge bağlanıp işley.

- **API açarlarınıñ saqlanuvı:** açarlar `sessionStorage` içinde saqlanğan tesadüfiy bir sır ile şifrelenir (AES-GCM); amelde bir sekmeniñ yañıdan yüklenüvinden qurtulalar, amma **yañı sekmeden yaki brauzerniñ yañıdan başlatılmasından qurtulmaylar** (sır yoq olur, şifrelengen açarlar `localStorage` içinde oqulmaz alda qala), şuña köre olarnı yañıdan kirsetmek kerek. Bir sınav ile teşkerilgen (yañıdan yüklev: açar qala; yañı sekme: boş).
- **Yerli saqlav (localStorage):** til (`ai-liber.lang`), tuz (`ai-liber.ksalt`) ile gizlengen API açarları (`ai-liber.aik.enc_*`, `ai-liber.aik.*`), 404 hatası qaytarğan modellerniñ yerli cedveli (`ai-liber.404`), bir yüzey tercihi (`ai-liber.sbw`), model cedvelini avtomatik yañartuv imkânı (`ai-liber.pollauto`, yalıñız belgilesañız). `sessionStorage` içinde: bir sessiya sırrı (`ailib_ssec`). Ayrıca: şahsiy malümat teşkerüv tercihi (`ai-liber.piiguard`) ve yalıñız imkânnı belgilesañız yerli tarih (`ai-liber.hist`, `ai-liber.conv`).
- **Sayfa yüklengende:** Pollinations'qa avtomatik hiç bir suram yiberilmez. Canlı model cedveli (`https://text.pollinations.ai/models`) yalıñız "Pollinations modellerini yañıdan yükle" / "Modelleri teşker ve yañart" ğa bassañız yaki yan panelde açıq "Cedvelni açılışta avtomatik yañart" ni belgilesañız soralır (isteñe bağlı, ögbaşta öçük; tercih `ai-liber.pollauto` içinde saqlanır). O vaqıtqa qadar sayfadaki yerli katalog qullanılır. Cevapta formulalar (`$…$`) olsa, KaTeX `vendor/` ten yüklenir (aynı menşe, SRI bütünlik teşkerüvi ile).
- **Bağlanılğan üçünci taraf hostları, yalıñız siziñ areketiñizden soñra (xaber yiberüv, cedvelni yañıdan yüklev, WebLLM'ni açuv):** `text.pollinations.ai`, `auth.pollinations.ai` (Pollinations); `duckduckgo.com` (DuckDuckGo AI Chat); `aihorde.net` (AI Horde); `api.openai.com`, `api.anthropic.com`, `generativelanguage.googleapis.com`, `api.perplexity.ai` ve diger provayderlerniñ API'leri, yalıñız agerde ilgili açarnı qullansañız; `raw.githubusercontent.com/mlc-ai/binary-mlc-llm-libs/00fe7a40e57e5e8eb9fef87526a4bf28ad5846c0/` (model kitaphanesi `.wasm`, sabitlengen commit, WebLLM tarafından SHA-256 SRI ile teşkerilir; yalıñız brauzer içindeki modelni açqanıñızda) ve eşkenler içün `huggingface.co/mlc-ai/` (+ `*.huggingface.co`, `*.hf.co`), olarnıñ sabitlengen hashı yoqtır. WebLLM özü (`@mlc-ai/web-llm@0.2.84`) CDN'de degil, `vendor/` içindedir.
- Xaberleriñiz saylanğan provayderge yiberilir; olarnıñ siyasetleri tatbıq etilir. Açarlar yalıñız ait olğan provayderge yiberilir.
- Sohbetke yüklengen dosyalar brauzerde yerli işlenir (.docx içün `vendor/mammoth.browser.min.js`, PDF içün `vendor/pdfjs/`), amma çıqarılğan metin xaber ile bile saylanğan provayderge yete. Kataloglarda haricî bağlantılar bar (yalıñız ögsterüv, basqanda).
- **CSP:** inline skript yalıñız `sha256` hashı ile ruhset etilir (`script-src` içinde `'unsafe-inline'` yoq); yüzey ameliyatları vekillik etilgen dispetçer ile (`data-onclick`, `data-onchange`, `data-oninput`, `data-onkeydown` + `data-arg`) işlenir, inline `on*` atributları yoq. **Skriptte er bir deñişiklikten soñra CSP meta'sındaki hashnı yañıdan esaplañız.** `script-src` yalıñız `'self'` ke (ve inline hashqa) ruhset bere: WebLLM, KaTeX, pdf.js ve mammoth `vendor/` ten yüklenir; hiç bir CDN hostuna ruhset berilmey. Bakıñız `NOTICE.md`.
- Yerli serverlerge (`localhost`) yalıñız olarnı saylasañız bağlanıla; HTTPS sayfalarından brauzer `http://localhost` çağırımlarını bloklay bilir (qarışıq mezmun).

## API açarları içün parol ile şifrelev (2.1.0 evelinden berli, isteñe bağlı)

"⚙️ API açarları" penceresinde "Parol qorçalavı" kartı bar. **Ögbaşta öçük**: açarlar evelki kibi işlemege devam eter (AES-GCM ile gizlengen, sır `sessionStorage` içinde).

- Açqanda, sessiyada o anda mevcut olğan akçalı provayder açarları **AES-256-GCM** ile şifrelenir, açar parolıñızdan **PBKDF2-SHA256, 600 000 tekrarlav ve tesadüfiy 16 baytlıq tuz** ile çıqarılır ve `ai-liber.aik.vault` içinde bir tek zarf olaraq saqlanır. Eski yazmalar yalıñız zarf keri oqulıp muvaffaqiyetli şifresi açılğandan soñra silinir (ziyansız köçürüv). "Qorçalavnı öçür" parolnı tasdıqlağandan soñra tersini yapar.
- İlova açılğanda parolnı soray (diyalognı qapata bilesiñiz; o alda açarlar mevcut olmay qala) ve açarlar o vaqıttan soñra yalıñız ıspalda saqlanır. "Şimdi qulfla" olarnı ıspaldan çıqarır.
- **Dürüst çekler:** bu cüz kiçkenedir ve **üçünci tarafnen teşkerilmegen**; parol keri qaytarılmaz (unutsañız, açarlarnı yañıdan kirsetiñiz); açarlarnıñ qulfı açıq vaqıtta sayfada işlegen zararlı skriptten yaki brauzer qoşmasından qorçalamaz; qısqa parol oflayn tahmin etile bile. Kartnıñ yüzey metni romence ve inglizce mevcuttir (diger tiller inglizceye qaytar).
- Sınavlar: `node tests/keyvault-core.test.mjs` (Node'da WebCrypto: kete-keler, yañlış parol, qurcalav, tekrarlavlar) ve `node tests/keyvault-ui.test.mjs` (başsız brauzer: açuv, yañıdan yüklev, qulfnı açuv, açar qoşuv, öçürüv).
- Tiller: kart ve diyaloglar 8 yüzey tilniñ er birinde mevcuttir (RO ve EN qol ile yazılğan; FR/IT/ES/PT/DE/HU **maşina tercimeleridir, ana tilini bilgenlernen teşkerilmegen**). Sınav: `node tests/keyvault-i18n.test.mjs`.

## AI Liber ve Nexus fără frontiere qarşılaştırması

İkisi de bir tek dosyalı sohbet ön yüzleridir ve "öz API açarıñız ile sohbet" qısmında kesişeler; maqsatlı olaraq ayrı tutulğandır.

| | AI Liber | Nexus fără frontiere |
|---|---|---|
| Maqsat | Er kes içün qapı: hesapsız parasız modeller, parasız suniy aqıllar rehberi, viktorina, prompt fikirleri | Açarı evelden bar olğanlar içün iş aleti: agentler, adım aqımları, öz agentleri |
| Hesapsız / parasız hızmetler | Ebet (Pollinations, DuckDuckGo, AI Horde) | Yoq: açar (yaki yerli bir uç noqta) kerek |
| Brauzer içindeki model (WebLLM) ve yerli Ollama / LM Studio | Ebet | Yerli uç noqtalar yalıñız "Custom" vasıtasınen |
| Agentler ve agent aqımları | Yoq | Ebet |
| Provayderler | OpenAI, Anthropic, Gemini, Groq, Mistral, OpenRouter, Perplexity ve daha çoq | Anthropic, OpenAI, Google ve "Custom" (OpenAI-uyumlı) |

Ayrıca bakıñız: https://chiuta.github.io/Nexus-fara-frontiere/

## Çeklemeler

Suniy aqıl cevapları yañlış ola bilir; ilova xaber sahası altında (yüzey tilinde) "Suniy aqıl yañlışlıq yapa bilir. Tıbbiy/uquqiy/maliye malümatı içün — mutahassısqa muracaat etiñiz" ihtarını kösterir. Xaberler saylanğan provayderler tarafından, olarnıñ siyasetlerine köre işlenir.

## Yerli / oflayn işletüv

`index.html` dosyasını endiriñiz ve brauzerde açıñız. Yüzey, katalog, viktorina ve rehberler internetsiz işley; er bir sohbet cevabı içün saylanğan provayderge (yaki kompyuteriñizde işlegen yerli Ollama/LM Studio serverine) bağlantı kerek.

## Lisenziya

MIT — LICENSE dosyasına bakıñız

## Teşkerüv

Teşkerüv: 2026-10-10 (2-nci devre: 2026-10-11) — `fetchPollModels()` endi isteñe bağlıdır (başlanğıçta yaki `visibilitychange` da razılığıñızsız endi işlemey); yüzeydeki açarlar aqqındaki xaber olarnıñ yalıñız sekme sessiyası içün saqlanğanını açıq ayta; KaTeX cdn.jsdelivr.net ten (index.html:~7063). Suniy aqıl cevaplarınıñ Markdown körsetüvi XSS'ten qorçalanğan (`<img onerror>`, `javascript:`, href'ke kirsetilgen atributlar, formulalar ile sınalğan). Kontrast ve fokus tüzetmeleri.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, bağlantı: alexio@trom.tf. İlova ticaretsiz (trade-free) TROM areketi (trom.tf) ruhunda teklif etilir; könüllü destek isteñe bağlıdır.

## Hulâsa

AI Liber — hesapsız parasız suniy aqıl hızmetleri, öz-açarıñıznı-alıp-kel (bring-your-own-key) API'leri, yerli Ollama/LM Studio serverleri ve brauzer içindeki WebLLM modeli içün bir tek HTML dosyalı sohbet ön yüzü, ayrıca parasız suniy aqıl aletleri rehberi, viktorina ve prompt fikirleri. 8 yüzey tili. Açarlar localStorage içinde saqlanır (AES-GCM ile gizlengen, küçlü şifrelev degil). Sohbet saylanğan provayderge internet erişimini talap eter. MIT lisenziyası.

## Menbalar 02.11.2026 tarihinde teşkerildi
- Anthropic (https://platform.claude.com/docs/en/about-claude/models/overview ve .../model-deprecations): `claude-sonnet-4-20250514` çekildi (15 iyün 2026) -> `claude-sonnet-5-5`; `claude-opus-4-6` -> `claude-opus-5-5`; `claude-haiku-4-5-20251001` qaldırıldı (er alda faal).
- OpenAI (https://developers.openai.com/api/docs/deprecations): `o1-mini` 27 oktyabr 2025 te çekildi -> `gpt-5.6-sol` (OpenAI'nıñ o3-mini içün köstergen almaştırıcısı); `gpt-4o` ve `gpt-4o-mini` qaldırıldı (ögünüv 14 yanvar 2027 içün planlanğan).
- Google (https://ai.google.dev/gemini-api/docs/deprecations): `gemini-2.0-flash` ögünildi (1 iyün 2026) -> `gemini-3.6-flash`; `gemini-1.5-pro` endi cedvelde yoq -> `gemini-3.8-flash`.
- Groq (https://console.groq.com/docs/deprecations): `llama-3.3-70b-versatile` 16 avğust 2026 te ögünildi -> `openai/gpt-oss-120b`; `mixtral-8x7b-32768` 20 mart 2025 te ögünildi -> `qwen/qwen3.8-27b`.
- Perplexity: `llama-3.1-sonar-large-128k-online` toqtatıldı -> `sonar-pro` (https://community.perplexity.ai/t/seeking-alternatives-for-llama-3-1-sonar-large-128k-online-after-february-22-2025/104).
- DuckDuckGo AI Chat: parasız model cedveli https://duckduckgo.com/duckduckgo-help-pages/duckai/chat-models ten (ilova içindeki metin yañartıldı); ilovağa qatı yazılğan DuckDuckGo API kimlikleri teşkerile bilmey ve deñiştirilmey qaldırıldı.
- Alet katalogı: Tome çıqarıldı (mahsulat 30 aprel 2025 te qapandı); Ollama -> https://ollama.com; parasız ChatGPT = GPT Luna modeli (Engadget, avğust 2026); Meta AI Muse Spark üzerinde işley; Playground: er 3 saatte 10 resim, domen playground.com.
- Teşkerilmegen: OpenRouter ":free" kimlikleri, Pollinations katalogı ve çekleri (menbalar bir-birine qarşı), katalogtaki diger yazmalarnıñ çoğu.

## Menbalar 11.10.2026 tarihinde teşkerildi
- DuckDuckGo AI Chat (duck.ai), hesapsız parasız modeller: TechRadar, "Duck.ai by DuckDuckGo review", 13 iyül 2026 (https://techradar.com/pro/duck-ai-review): Claude 4.5 Haiku, GPT-4o mini, GPT-5 mini, gpt-oss-120b, Llama 4 Scout, Mistral Small 3 24B. İlovada DuckDuckGo içün qatı yazılğan modeller (Claude 3 Haiku, Llama 3.1 70B, Mixtral 8x7B, o3-mini) çekilgen ola bilir; DuckDuckGo'nıñ API kimlikleri şebekesiz teşkerile bilmey ve deñiştirilmedi (ilovada "Modelleri teşker ve yañart" ve 404 qaytarğan modeller cedveli bar).
- Pollinations (metin, açarsız, anonim ~15 san.de 1 suram, isteñe bağlı parasız açar): https://free-llm.com/provider/pollinations-ai (sayfa oktyabr 2026 de yañartılğan).
- Uquqiy metinler ("v1.0 · 12 aprel 2026" nushası) bu devrede deñiştirilmedi; olarnıñ tarihı müellifniñ qararıdır ve deñiştirilmedi.

## Tarih / Deñişiklikler jurnalı

### 2.0.0 — 2026-10-26
- Yañı **Model laboratoriyası** (yan panelde ve üst çubuqta 🧪): aynı sualni birbir-ardına bir qaç modelge yibereñiz ve bu cihazda ölçülgen birinci token vaqtını, umumiy vaqıtnı, simvol/san.nı ve (yalıñız Chrome) JS heap deñişimini qıyaslañız; er model içün gizlilik profili (brauzerde qala / yalıñız yerli serveriñiz / qaysı haricî host), er model içün medianalar ve sevgen cevaplarıñız ile yerli reyestr, JSON/CSV eksport. Açarsız haricî hızmetler içün aynı razılıq ve sohbettekı aynı şahsiy malümat teşkerüvi tatbıq etile. Ölçülmegen: modelniñ GPU/RAM ıspalı (brauzerler onı açmaylar).

### 1.4.9 — 2026-10-23
- Saqlav açarları endi ilova prefiksini taşıy (`ai-liber.*`); mevcut malümat (til, tarih, şifrelengen API açarları, tuz) başlanğıçta avtomatik köçürilir ve eski `.fff.json` nusıaları er alda import etile bile.
- fff-kit 1.2.0: prefikssiz saqlav tüzetildi
- Tez promptlar: fransuzca, almanca, ispanca, portugalca ve italyancada yoq "Verimlilik" kategoriyası qoşuldı (til tenligi).

### 1.4.7 — 2026-10-22
- Kitaphane yüklev endi CDN'ge ışanmay: WebLLM 0.2.84 (ve KaTeX 0.16.9) `vendor/` içindedir ve aynı menşeden yüklenir; model kitaphaneleri (`.wasm`) sabitlengen `binary-mlc-llm-libs` commit'inden kele ve SHA-256 SRI ile teşkerile (uyğunsızlıqta ret etile). CSP endi `esm.run`, `cdn.jsdelivr.net` yaki `raw.githubusercontent.com` nıñ tamamına ruhset bermey.
- Gemma 2 model kimlikleri endi WebLLM 0.2.84 ile uyğun (`gemma-2-*-it-q4f16_1-MLC`). Yañı `NOTICE.md`. Qoşulğan ölçü: ~6,4 MB.

- 1.4.6 — 2026-10-22: fff-kit 1.1.4: tutunuv nuqtaları ve asğariy metin ölçüsi
- 1.4.5 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 tekrarlav, clickjacking'ke qarşı qorçalav
- 1.4.4 — 2026-10-22: Açarsız haricî hızmetke (Pollinations, DuckDuckGo, AI Horde) birinci xaberden evel razılıq diyalogı; modelni çıqaruv tasdıqı window.confirm yerine sayfa içindeki diyalognı qullana; mobilde ≥ 12 px metin ve büyükçe belgilev qutuları.

- 1.4.3 — 2026-10-22: **tüzetme**: AI Horde ve yerli model adları (LM Studio, Ollama) ve keşf etüv ızgarasındaki AI Horde kartı endi saylanğan tilni taqip eter.
- **1.4.2 (22 oktyabr 2026):** Sayfa serlevası endi yüzey tilini taqip eter; model cedveli etiketleri ve Keşf et katalogı başlanğıçta saqlanğan tilde yañıdan qurulır (evelden yañıdan yükleviden soñra romence qalıp ketkenler); model teşkerüv diyalogınıñ metni tercime etildi.
- **1.4.1 — 2026-10-19:** yiberüvden evelki şahsiy malümat teşkerüvi, "ne çıqa" köstergisi ve yuqarıda tasvirlengen isteñe bağlı yerli tarih (1.1.0 de kirsetilgen) cari nushada mevcuttir: olar evelki arıtuvda yañlışlıqnen çıqarılğan edi ve aynı areket ve yañı sınavlar (`tests/fff-r8.test.mjs`) ile yañıdan yapıldı. Yüzey (modellerniñ tasvirleri ile bile) macarca da kirgen 8 tilde mevcuttir.
- **1.1.0 — 2026-10-14:** yiberüvden evel şahsiy malümat içün yerli teşkerüv (`FFF.pii`), "ne çıqa" köstergisi, isteñe bağlı qıdırıla bilgen yerli tarih (`FFF.search`), şifrelengen `.fff.json` nusıası (`FFF.bundle`), şeffaflıq etiketi; sınavlar `tests/fff-r8.test.mjs` içinde.
- 1.0.0 — 2026-10-12: nusha ve soñki yañartma tarihı ilovada kösterilir
- **11 oktyabr 2026 (7-nci devre)** — API açarları panelinde emniyet notı endi sözme-söz `<strong>NOT</strong>` kösterilmey (HTML etiketleri 7 tildeki metinden çıqarıldı); yan paneldeki "🤖 AI Models" serlevası ve "N models (cache/live)" belgileri endi til deñişkende tercime etile; modellerniñ hasiyet etiketleri ("Eñ tez", "Mantıq yürütüv", "Programlav" ve ilâh.) EN/FR/IT/ES/PT/DE tillerine tercime etildi; Sazlamalardaki provayder rehberleri RO olmağan tillerde inglizce (romence degil) körsetile; CSP yañıdan esaplanğan hashnı saqlay. Uquqiy metinler deñiştirilmedi. 0 hata, 1280×800 ve 360×740 de axe 0 ihlâl.
- **11 oktyabr 2026 (ekinci müdaale)** — 112 inline `on*` atributı (85 ayrı işleyici) `body` seviyesindeki vekillik etilgen dispetçerge almaştırıldı ve CSP endi `script-src` içinde `'unsafe-inline'` tutmay (`sha256` hashı); areket tenligi ilovanıñ 12 alında avtomatik teşkerildi (eski ve yañı nushada çıqarılğan 6 800 den ziyade vaqia, aynı çağırımlar ve argumentler, 0 farq) ve CSP faal iken de (0 hata, 0 ihlâl). Model katalogı endi til deñişkende yañıdan qurulır ("brauzerde işley", "Brauzerde yerli" etiketleri, mantıq yürütüv topları endi eski tilde qalmay), Sazlamalardaki provayder rehberleriniñ inglizce tercimesi bar (diger tillerde romence qala), destek vidjetiniñ etiketi ve aria-label'leri 7 tilge tercime etildi, OpenAI/Anthropic rehberlerindeki sınav kredit teklifleri vaat olaraq degil, deñişken olaraq ("saytnı teşkeriñiz") yazıldı.
- **11 oktyabr 2026** — hoş keldiñiz ekranı til deñişkende yañıdan yaratıla (evelleri inglizce/fransuzca ve ilâh. yüzeyde romence qalğan edi); baner endi çabuq eskirgen modellerni (GPT-4, Llama 70B, DeepSeek R1…) saymay; DuckDuckGo rehberi tarihlendi ve çekilgen modeller aqqında ihtar taşıy; "Keşf et" te parasız planlarnıñ deñişüvi aqqında tarihlı not; internet talap etken modelni saylağanda şebeke hatası yerine açıq "oflayn siz" xaberi (7 tilde); 360 px te endi gorizontal taşuv yoq (üst çubuq, Uquqiy sayfa).
- Erişilebilirlik: mezmun `main` içindedir (Uquqiy sayfa ile bile), körünmegen `h1` serlevası, serlevalar sırası tüzetildi, destek vidjetinde `complementary` rolü; axe-core: Sohbet, Keşf et, İpuçları ve Uquqiy sayfalarda 1280×800 ve 360×740 de 0 ihlâl. 113 inline `onclick`/`onchange` atributı qaldı (CSP `'unsafe-inline'` ke ruhset bere; keñ regressiya sınavlarısız olarnı yañıdan tüzmek tehlikeli olır edi). İlovanıñ nusha nomeri yoq.
