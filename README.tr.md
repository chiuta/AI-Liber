# AI Liber — Herkes için yapay zekâ

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.4.4 · **Son güncelleme:** 2026-11-22

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Durum:** kararlı (2.2.0). API anahtarlarının isteğe bağlı parolayla şifrelenmesi yenidir ve **üçüncü bir tarafça denetlenmemiştir**.

**Çevrimdışı:** kısmen. Arayüz ve pakete dahil kitaplıklar ilk ziyaretten sonra çevrimdışı yüklenir (service worker); yerel Ollama / LM Studio sunucuları ve bir kez indirildikten sonra WebLLM modeli dışında, her sohbet yanıtı seçilen sağlayıcıya ağ bağlantısı gerektirir.

Ücretsiz yapay zekâ modelleriyle veya kendi API anahtarlarınızla sohbet edin; ayrıca en iyi ücretsiz yapay zekâlara dair bir rehber, tek bir HTML dosyasında.

**Canlı uygulama:** https://chiuta.github.io/AI-Liber/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

AI Liber, birçok dil modeli sağlayıcısına tek bir sohbet arayüzü sunan tek dosyalı bir uygulamadır (`index.html`): hesap gerektirmeyen ücretsiz hizmetler (örneğin Pollinations, DuckDuckGo AI Chat, AI Horde), kendi API anahtarınızla kullanılan hizmetler (OpenAI, Anthropic, Gemini, Groq, Mistral, OpenRouter, Perplexity), yerel sunucular (Ollama, LM Studio) ve WebLLM aracılığıyla doğrudan tarayıcıda çalışan bir model. Ayrıca ücretsiz yapay zekâlardan oluşan bir katalog, bir test ve istem (prompt) fikirleri bölümü de içerir.

## Özellikler

- Model/sağlayıcı seçicisiyle sohbet, "➤ Gönder" düğmesiyle gönderme, süren bir isteği durdurma.
- Markdown biçimlendirme çubuğu (kalın, italik, üstü çizili, kod, liste, alıntı, tablo vb.).
- Anahtar gerektiren sağlayıcılar için bir "API anahtarlarını yapılandır" paneli; anahtarlar yerel olarak saklanır ve AES-GCM ile gizlenir (uygulama bunun güçlü bir şifreleme olmadığı konusunda açıkça uyarır).
- Model listesini yenilemek için "Modelleri denetle ve güncelle" düğmesi.
- Yerel Ollama sunucuları (`localhost:11434`) ve LM Studio (`localhost:1234`) ile tarayıcı içi yerel model (WebLLM) desteği.
- Kategoriye (Sohbet, Araştırma, Görseller, Yapay Zekâ Video, Medya, Kod, Yazı, Verimlilik, Yaratıcı) ve "Hesapsız" / "Yerel (tarayıcı)" ölçütüne göre süzülebilen bir "En iyi ücretsiz yapay zekâlar" kataloğu.
- "⚡ Hızlı fikirler" (istemler), "🧠 Yapay Zekâ Testi" ve "⌨️ Kısayollar" içeren bir alt panel.
- 8 dilde arayüz: Romence, İngilizce, Fransızca, Almanca, İspanyolca, Portekizce, İtalyanca, Macarca.
- Gizlilik metinleri (GDPR), koşullar ve çerezler/yerel depolama hakkında bilgiler, her dilde.

## Gizlilik özellikleri (1.1.0'dan beri)

- **Göndermeden önce kişisel veriler için yerel denetim** (`FFF.pii`): ileti harici bir hizmete (Pollinations, DuckDuckGo, AI Horde, API anahtarlı hizmetler) gitmek üzereyken uygulama yerel olarak e-postaları, telefon numaralarını, IBAN'ları (mod 97), CNP'leri (sağlama basamağı), kartları (Luhn), IP'leri, anahtarları/belirteçleri arar. Bir şey bulursa, siz seçene kadar hiçbir şey göndermez: "İşaretli öğeleri maskele ve devam et", "Maskelemeden devam et" veya "İptal" (metin alanda kalır). Kenar çubuğundan kapatılabilir (tercih saklanır). Yerel modellerde (WebLLM, Ollama, LM Studio) metin bilgisayardan çıkmadığı için iletişim kutusu gösterilmez.
- Model seçicisinin yanında **"Bu cihazdan ne çıkıyor" göstergesi**: "Yerel: iletiler tarayıcıda kalır" (WebLLM), "Yerel: iletiler yalnızca bu bilgisayardaki sunucuya gider" (Ollama/LM Studio) veya "İletiler <host> adresine gider" (harici hizmetler). WebLLM için gösterge, model dosyalarının ilk kullanımda ağdan indirildiğini, ancak metninizin dışarı çıkmadığını belirtir.
- **İsteğe bağlı yerel sohbet geçmişi (varsayılan olarak kapalı):** "Sohbetleri bu cihazda kaydet" seçeneğini işaretlerseniz sohbetler `localStorage` içinde (`ai-liber.conv`, `ai-liber.hist` anahtarları) saklanır; isterseniz kişisel veriler maskelenir ("Geçmişte kişisel veri ara" düğmesi). "🗂 Yerel geçmiş" panelinde anlama göre yerel arama (`FFF.search`: BM25, aksanlı harfler, yakın biçimler, vurgulanmış parçalar), bir sohbeti sohbette sürdürme, sohbet başına silme ve Markdown dışa aktarma bulunur.
- Şeffaflık etiketi aracılığıyla **geçmişin şifreli kopyası** (Şifreli dışa aktar, parola). API anahtarları ve oturum sırrı kopyaya **dahil edilmez** (bir testle doğrulandı).

### Sınırlar
- Kişisel veri tespiti sezgiseldir (özel adlar ve adreslerde güven düzeyi düşüktür). Hassas verilerin bulunmadığını garanti etmez.
- Maskeleme, ileti alanındaki metne uygulanır; sohbete önceden yüklenmiş dosyalara uygulanmaz.
- Geçmişin bir boyut sınırı vardır; aşıldığında en eski sohbetler silinir (bir iletiyle).

**FFF kiti.** `fff-kit` içinden (`index.html` içine yapıştırılmış, ağ yok) `core, label, bundle, pii, search` modülleri kullanılır: şeffaflık etiketi (alt bilgideki sürüme basın), isteğe bağlı AES-GCM + PBKDF2 şifrelemeli `.fff.json` dışa/içe aktarma ve silme, yerel kişisel veri tespiti ve yerel BM25 araması. CSP ilkesi, satır içi betiklerin `sha256` özetleri dışında önceki sürümden **değiştirilmemiştir** (yeni stiller `<style>` içindedir ve zaten mevcut olan `style-src 'unsafe-inline'` kapsamındadır; yeni bir host eklenmedi). Yeni metinlerin fr/it/es/pt/hu/de çevirileri otomatiktir ve **ana dili konuşanlarca doğrulanmamıştır**. Kişisel veri tespiti sezgiseldir: bir şeyi kaçırabilir veya yanlış işaretleyebilir; kendi denetiminizin yerini tutmaz.

## Kullanım kılavuzu

1. Uygulamayı açın ve dil seçicisinden dili seçin (Română, English, Français, Deutsch, Español, Português, Italiano, Magyar).
2. Listeden bir model seçin. "Hesapsız" işaretli modeller anahtar gerektirmez.
3. Anahtarlı bir sağlayıcı için: "⚙️ API anahtarlarını yapılandır" düğmesine basın, istediğiniz sağlayıcının anahtarını girin ve pencereyi kapatın.
4. İletiyi metin alanına yazın ve Enter'a veya "➤ Gönder"e basın. Shift+Enter yeni satır ekler.
5. Biçimlendirme: Ctrl+B (kalın), Ctrl+I (italik), Ctrl+Z (geri al); Esc pencereleri kapatır; ↑↓ model listesinde gezinir.
6. Yerel modeller için: Ollama'yı `OLLAMA_ORIGINS=* ollama serve` ile veya LM Studio sunucusunu 1234 numaralı bağlantı noktasında başlatın, ardından yerel modeli seçin.
7. İlham almak ve hizmetleri keşfetmek için "⚡ Hızlı fikirler", "🧠 Yapay Zekâ Testi" veya "En iyi ücretsiz yapay zekâlar" bölümünü kullanın.
8. Verileri silmek için gizlilik penceresinde açıklanan seçenekleri kullanın veya tarayıcıda sitenin verilerini temizleyin.

## Gizlilik ve ağ

Uygulama **kesin olarak çevrimdışı değildir**: sohbet yalnızca sizin seçtiğiniz hizmetlerle iletişim kurarak çalışır.

- **API anahtarı kalıcılığı:** anahtarlar, `sessionStorage` içinde tutulan rastgele bir sırla şifrelenir (AES-GCM); uygulamada aynı sekmenin yeniden yüklenmesinden sağ çıkarlar, ancak **yeni bir sekmeden veya tarayıcının yeniden başlatılmasından sağ çıkmazlar** (sır kaybolur, şifreli anahtarlar `localStorage` içinde okunamaz halde kalır), bu yüzden yeniden girilmeleri gerekir. Bir testle doğrulandı (yeniden yükleme: anahtar kalır; yeni sekme: boş).
- **Yerel depolama (localStorage):** dil (`ai-liber.lang`), bir tuzla (`ai-liber.ksalt`) gizlenmiş API anahtarları (`ai-liber.aik.enc_*`, `ai-liber.aik.*`), 404 hatası döndüren modellerin yerel listesi (`ai-liber.404`), bir arayüz tercihi (`ai-liber.sbw`), model listesini otomatik güncelleme seçeneği (`ai-liber.pollauto`, yalnızca işaretlerseniz). `sessionStorage` içinde: bir oturum sırrı (`ailib_ssec`). Ayrıca: kişisel veri denetimi tercihi (`ai-liber.piiguard`) ve yalnızca seçeneği işaretlerseniz yerel geçmiş (`ai-liber.hist`, `ai-liber.conv`).
- **Sayfa yüklenirken:** Pollinations'a otomatik hiçbir istek gönderilmez. Canlı model listesi (`https://text.pollinations.ai/models`) yalnızca "Pollinations modellerini yeniden yükle" / "Modelleri denetle ve güncelle" düğmesine bastığınızda veya kenar çubuğunda açıkça "Listeyi açılışta otomatik güncelle" seçeneğini işaretlediğinizde istenir (isteğe bağlı, varsayılan olarak kapalı; tercih `ai-liber.pollauto` içinde saklanır). O zamana kadar sayfadaki yerel katalog kullanılır. Bir yanıt formül (`$…$`) içerdiğinde KaTeX `vendor/` içinden yüklenir (aynı köken, SRI bütünlük denetimiyle).
- **İletişim kurulan üçüncü taraf hostlar, yalnızca sizin bir eyleminizden sonra (ileti gönderme, listeyi yeniden yükleme, WebLLM'i etkinleştirme):** `text.pollinations.ai`, `auth.pollinations.ai` (Pollinations); `duckduckgo.com` (DuckDuckGo AI Chat); `aihorde.net` (AI Horde); `api.openai.com`, `api.anthropic.com`, `generativelanguage.googleapis.com`, `api.perplexity.ai` ve diğer sağlayıcıların API'leri, yalnızca ilgili anahtarı kullanırsanız; `raw.githubusercontent.com/mlc-ai/binary-mlc-llm-libs/00fe7a40e57e5e8eb9fef87526a4bf28ad5846c0/` (model kitaplığı `.wasm`, sabitlenmiş commit, WebLLM tarafından SHA-256 SRI ile doğrulanır; yalnızca tarayıcı içi modeli etkinleştirdiğinizde) ve ağırlıklar için `huggingface.co/mlc-ai/` (+ `*.huggingface.co`, `*.hf.co`); bunların sabitlenmiş bir özeti yoktur. WebLLM'in kendisi (`@mlc-ai/web-llm@0.2.84`) bir CDN'de değil, `vendor/` içindedir.
- İletileriniz seçilen sağlayıcıya gönderilir; onların politikaları geçerlidir. Anahtarlar yalnızca ait oldukları sağlayıcıya gönderilir.
- Sohbete yüklenen dosyalar tarayıcıda yerel olarak işlenir (.docx için `vendor/mammoth.browser.min.js`, PDF için `vendor/pdfjs/`), ancak çıkarılan metin iletiyle birlikte seçilen sağlayıcıya ulaşır. Kataloglar harici bağlantılar içerir (yalnızca gezinme, tıklandığında).
- **CSP:** satır içi betiğe yalnızca `sha256` özetiyle izin verilir (`script-src` içinde `'unsafe-inline'` yoktur); arayüz olayları devredilmiş bir dağıtıcı (`data-onclick`, `data-onchange`, `data-oninput`, `data-onkeydown` + `data-arg`) tarafından işlenir, satır içi `on*` öznitelikleri yoktur. **Betikte herhangi bir değişiklikten sonra CSP meta etiketindeki özeti yeniden hesaplayın.** `script-src` yalnızca `'self'` değerine (artı satır içi özete) izin verir: WebLLM, KaTeX, pdf.js ve mammoth `vendor/` içinden yüklenir; hiçbir CDN hostuna izin verilmez. Bkz. `NOTICE.md`.
- Yerel sunuculara (`localhost`) yalnızca onları seçerseniz bağlanılır; HTTPS sayfalarından tarayıcı, `http://localhost` çağrılarını engelleyebilir (karma içerik).

## API anahtarları için parolayla şifreleme (2.1.0'dan beri, isteğe bağlı)

"⚙️ API anahtarları" penceresinde bir "Parola koruması" kartı vardır. **Varsayılan olarak kapalı**: anahtarlar eskiden olduğu gibi çalışmaya devam eder (AES-GCM ile gizlenmiş, sır `sessionStorage` içinde).

- Açtığınızda, oturumda o anda bulunan ücretli sağlayıcı anahtarları **AES-256-GCM** ile şifrelenir; anahtar, parolanızdan **PBKDF2-SHA256, 600.000 yineleme ve rastgele 16 baytlık bir tuz** ile türetilir ve `ai-liber.aik.vault` içinde tek bir zarf olarak saklanır. Eski kayıtlar yalnızca zarf geri okunup başarıyla çözüldükten sonra silinir (kayıpsız taşıma). "Korumayı kapat" parolayı onayladıktan sonra tersini yapar.
- Uygulama açılırken parolayı sorar (iletişim kutusunu kapatabilirsiniz; bu durumda anahtarlar kullanılamaz kalır) ve anahtarlar ondan sonra yalnızca bellekte tutulur. "Şimdi kilitle" onları bellekten siler.
- **Dürüst sınırlar:** bileşen küçüktür ve **üçüncü bir tarafça denetlenmemiştir**; parola kurtarılamaz (unutursanız anahtarları yeniden girin); anahtarların kilidi açıkken sayfada çalışan kötü amaçlı bir betiğe veya tarayıcı eklentisine karşı koruma sağlamaz; kısa bir parola çevrimdışı tahmin edilebilir. Kartın arayüz metni Romence ve İngilizce olarak mevcuttur (diğer diller İngilizceye döner).
- Testler: `node tests/keyvault-core.test.mjs` (Node'da WebCrypto: gidiş-dönüş, yanlış parola, kurcalama, yinelemeler) ve `node tests/keyvault-ui.test.mjs` (başsız tarayıcı: açma, yeniden yükleme, kilidi açma, anahtar ekleme, kapatma).
- Diller: kart ve iletişim kutuları 8 arayüz dilinin hepsinde mevcuttur (RO ve EN elle yazılmıştır; FR/IT/ES/PT/DE/HU **makine çevirisidir, ana dili konuşanlarca doğrulanmamıştır**). Test: `node tests/keyvault-i18n.test.mjs`.

## AI Liber ve Nexus fără frontiere karşılaştırması

İkisi de tek dosyalı sohbet ön yüzleridir ve "kendi API anahtarınızla sohbet" kısmında örtüşürler; bilerek ayrı tutulmuşlardır.

| | AI Liber | Nexus fără frontiere |
|---|---|---|
| Amaç | Herkes için bir geçit: hesapsız ücretsiz modeller, ücretsiz yapay zekâ rehberi, test, istem fikirleri | Zaten anahtarı olanlar için bir çalışma aracı: ajanlar, adım akışları, kendi ajanları |
| Hesapsız / ücretsiz hizmetler | Evet (Pollinations, DuckDuckGo, AI Horde) | Hayır: bir anahtar (veya yerel bir uç nokta) gerekir |
| Tarayıcı içi model (WebLLM) ve yerel Ollama / LM Studio | Evet | Yerel uç noktalar yalnızca "Custom" aracılığıyla |
| Ajanlar ve ajan akışları | Hayır | Evet |
| Sağlayıcılar | OpenAI, Anthropic, Gemini, Groq, Mistral, OpenRouter, Perplexity ve daha fazlası | Anthropic, OpenAI, Google ve "Custom" (OpenAI uyumlu) |

Ayrıca bakın: https://chiuta.github.io/Nexus-fara-frontiere/

## Sınırlamalar

Yapay zekâ yanıtları yanlış olabilir; uygulama ileti alanının altında (arayüz dilinde) "Yapay zekâ hata yapabilir. Tıbbi/hukuki/mali bilgiler için — bir uzmana danışın" uyarısını görüntüler. İletiler, seçilen sağlayıcılar tarafından, onların politikalarına göre işlenir.

## Yerel / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve bir tarayıcıda açın. Arayüz, katalog, test ve rehberler internetsiz çalışır; herhangi bir sohbet yanıtı için seçilen sağlayıcıya (veya bilgisayarınızda çalışan yerel bir Ollama/LM Studio sunucusuna) bağlantı gerekir.

## Lisans

MIT — LICENSE dosyasına bakın

## Denetim

Denetim: 2026-10-10 (2. tur: 2026-10-11) — `fetchPollModels()` artık isteğe bağlıdır (başlangıçta veya sizin onayınız olmadan `visibilitychange` olayında çalışmaz); arayüzdeki anahtarlarla ilgili ileti, bunların yalnızca sekme oturumu boyunca durduğunu açıkça belirtir; KaTeX, cdn.jsdelivr.net'ten (index.html:~7063). Yapay zekâ yanıtlarının Markdown işlemesi XSS'e karşı korumalıdır (`<img onerror>`, `javascript:`, href içine enjekte edilmiş öznitelikler, formüllerle sınandı). Kontrast ve odak düzeltmeleri.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf. Uygulama, ticaretten arınmış (trade-free) TROM hareketi (trom.tf) ruhuyla sunulmaktadır; gönüllü destek isteğe bağlıdır.

## Özet

AI Liber; hesapsız ücretsiz yapay zekâ hizmetleri, kendi anahtarını getir (bring-your-own-key) API'leri, yerel Ollama/LM Studio sunucuları ve tarayıcı içi bir WebLLM modeli için tek dosyalı bir HTML sohbet ön yüzüdür; buna ek olarak ücretsiz yapay zekâ araçları dizini, bir test ve istem fikirleri sunar. 8 arayüz dili. Anahtarlar localStorage içinde saklanır (AES-GCM ile gizlenmiş, güçlü şifreleme değildir). Sohbet, seçilen sağlayıcıya internet erişimi gerektirir. MIT lisansı.

## Kaynaklar 02.11.2026 tarihinde doğrulandı
- Anthropic (https://platform.claude.com/docs/en/about-claude/models/overview ve .../model-deprecations): `claude-sonnet-4-20250514` kullanımdan kaldırıldı (15 Haziran 2026) -> `claude-sonnet-5-5`; `claude-opus-4-6` -> `claude-opus-5-5`; `claude-haiku-4-5-20251001` korundu (hâlâ etkin).
- OpenAI (https://developers.openai.com/api/docs/deprecations): `o1-mini` 27 Ekim 2025'te kullanımdan kaldırıldı -> `gpt-5.6-sol` (OpenAI'nin o3-mini için belirttiği yedek); `gpt-4o` ve `gpt-4o-mini` korundu (kapatma 14 Ocak 2027 için planlandı).
- Google (https://ai.google.dev/gemini-api/docs/deprecations): `gemini-2.0-flash` kapatıldı (1 Haziran 2026) -> `gemini-3.6-flash`; `gemini-1.5-pro` artık listelenmiyor -> `gemini-3.8-flash`.
- Groq (https://console.groq.com/docs/deprecations): `llama-3.3-70b-versatile` 16 Ağustos 2026'da kapatıldı -> `openai/gpt-oss-120b`; `mixtral-8x7b-32768` 20 Mart 2025'te kapatıldı -> `qwen/qwen3.8-27b`.
- Perplexity: `llama-3.1-sonar-large-128k-online` kullanımdan kalktı -> `sonar-pro` (https://community.perplexity.ai/t/seeking-alternatives-for-llama-3-1-sonar-large-128k-online-after-february-22-2025/104).
- DuckDuckGo AI Chat: ücretsiz model listesi https://duckduckgo.com/duckduckgo-help-pages/duckai/chat-models adresinden (uygulama içi metin güncellendi); uygulamaya sabit olarak yazılmış DuckDuckGo API kimlikleri doğrulanamaz ve değiştirilmeden bırakıldı.
- Araç dizini: Tome kaldırıldı (ürün 30 Nisan 2025'te kapandı); Ollama -> https://ollama.com; ücretsiz ChatGPT = GPT Luna modeli (Engadget, Ağustos 2026); Meta AI, Muse Spark üzerinde çalışır; Playground: her 3 saatte 10 görsel, alan adı playground.com.
- Doğrulanmadı: OpenRouter ":free" kimlikleri, Pollinations kataloğu ve sınırları (kaynaklar birbiriyle çelişiyor), dizindeki diğer kayıtların çoğu.

## Kaynaklar 11.10.2026 tarihinde doğrulandı
- DuckDuckGo AI Chat (duck.ai), hesapsız ücretsiz modeller: TechRadar, "Duck.ai by DuckDuckGo review", 13 Temmuz 2026 (https://techradar.com/pro/duck-ai-review): Claude 4.5 Haiku, GPT-4o mini, GPT-5 mini, gpt-oss-120b, Llama 4 Scout, Mistral Small 3 24B. Uygulamada DuckDuckGo için sabit olarak yazılmış modeller (Claude 3 Haiku, Llama 3.1 70B, Mixtral 8x7B, o3-mini) kullanımdan kalkmış olabilir; DuckDuckGo'nun API kimlikleri ağ olmadan doğrulanamaz ve değiştirilmedi (uygulamada "Modelleri denetle ve güncelle" ve 404 döndüren modellerin listesi vardır).
- Pollinations (metin, anahtarsız, anonim ~15 sn'de 1 istek, isteğe bağlı ücretsiz anahtar): https://free-llm.com/provider/pollinations-ai (sayfa Ekim 2026'da güncellendi).
- Hukuki metinler ("v1.0 · 12 Nisan 2026" sürümü) bu turda değiştirilmedi; tarihleri yazarın kararıdır ve değiştirilmedi.

## Geçmiş / Değişiklik günlüğü

### 2.0.0 — 2026-10-26
- Yeni **Model laboratuvarı** (kenar çubuğunda ve üst çubukta 🧪): aynı soruyu art arda birkaç modele gönderin ve bu cihazda ölçülen ilk belirteç süresini, toplam süreyi, karakter/sn değerini ve (yalnızca Chrome) JS yığın değişimini karşılaştırın; model başına gizlilik profili (tarayıcıda kalır / yalnızca yerel sunucunuz / hangi harici host), model başına medyanlar ve tercih ettiğiniz yanıtlarla yerel kayıt, JSON/CSV dışa aktarma. Anahtarsız harici hizmetler için aynı onay ve sohbetteki aynı kişisel veri denetimi geçerlidir. Ölçülmeyen: modelin GPU/RAM belleği (tarayıcılar bunu açığa çıkarmaz).

### 1.4.9 — 2026-10-23
- Depolama anahtarları artık uygulama önekini taşır (`ai-liber.*`); mevcut veriler (dil, geçmiş, şifreli API anahtarları, tuz) açılışta otomatik olarak taşınır ve eski `.fff.json` kopyaları hâlâ içe aktarılabilir.
- fff-kit 1.2.0: öneksiz depolama düzeltildi
- Hızlı istemler: Fransızca, Almanca, İspanyolca, Portekizce ve İtalyancada eksik olan "Verimlilik" kategorisi eklendi (dil eşitliği).

### 1.4.7 — 2026-10-22
- Kitaplık yükleme artık bir CDN'ye güvenmez: WebLLM 0.2.84 (ve KaTeX 0.16.9) `vendor/` içindedir ve aynı kökenden yüklenir; model kitaplıkları (`.wasm`) sabitlenmiş bir `binary-mlc-llm-libs` commit'inden gelir ve SHA-256 SRI ile doğrulanır (uyuşmazlıkta reddedilir). CSP artık `esm.run`, `cdn.jsdelivr.net` veya `raw.githubusercontent.com`'un tamamına izin vermez.
- Gemma 2 model kimlikleri artık WebLLM 0.2.84 ile eşleşir (`gemma-2-*-it-q4f16_1-MLC`). Yeni `NOTICE.md`. Eklenen boyut: ~6,4 MB.

- 1.4.6 — 2026-10-22: fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu
- 1.4.5 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama hırsızlığına (clickjacking) karşı koruma
- 1.4.4 — 2026-10-22: Anahtarsız bir harici hizmete (Pollinations, DuckDuckGo, AI Horde) ilk iletiden önce onay iletişim kutusu; model kaldırma onayı window.confirm yerine sayfa içi bir iletişim kutusu kullanır; mobilde ≥ 12 px metin ve daha büyük onay kutuları.

- 1.4.3 — 2026-10-22: **düzeltme**: AI Horde ve yerel model adları (LM Studio, Ollama) ile keşif ızgarasındaki AI Horde kartı artık seçilen dili izler.
- **1.4.2 (22 Ekim 2026):** Sayfa başlığı artık arayüz dilini izler; model listesi etiketleri ve Keşfet kataloğu açılışta kayıtlı dilde yeniden oluşturulur (yeniden yüklemeden sonra Romence kalıyorlardı); model denetimi iletişim kutusunun metni çevrildi.
- **1.4.1 — 2026-10-19:** gönderim öncesi kişisel veri denetimi, "ne çıkıyor" göstergesi ve yukarıda açıklanan isteğe bağlı yerel geçmiş (1.1.0'da getirilmişti) güncel sürümde mevcuttur: önceki bir temizlikte yanlışlıkla kaldırılmışlardı ve aynı davranışla ve yeni testlerle (`tests/fff-r8.test.mjs`) yeniden uygulandılar. Arayüz (modellerin açıklamaları dahil) Macarca dahil 8 dilde mevcuttur.
- **1.1.0 — 2026-10-14:** göndermeden önce kişisel veriler için yerel denetim (`FFF.pii`), "ne çıkıyor" göstergesi, isteğe bağlı aranabilir yerel geçmiş (`FFF.search`), şifreli `.fff.json` kopyası (`FFF.bundle`), şeffaflık etiketi; testler `tests/fff-r8.test.mjs` içinde.
- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir
- **11 Ekim 2026 (7. tur)** — API anahtarları panelinde güvenlik notu artık düz `<strong>NOT</strong>` göstermiyor (HTML etiketleri 7 dildeki metinden kaldırıldı); yan paneldeki "🤖 AI Models" başlığı ve "N models (cache/live)" rozetleri artık dil değiştiğinde çevriliyor; modellerin özellik etiketleri ("En hızlı", "Akıl yürütme", "Programlama" vb.) EN/FR/IT/ES/PT/DE dillerine çevrildi; Ayarlar'daki sağlayıcı rehberleri RO dışı dillerde İngilizce (Romence değil) görünüyor; CSP yeniden hesaplanan özeti koruyor. Hukuki metinler değiştirilmedi. 0 hata, 1280×800 ve 360×740'ta axe 0 ihlal.
- **11 Ekim 2026 (ikinci müdahale)** — 112 satır içi `on*` özniteliği (85 farklı işleyici) `body` düzeyinde devredilmiş bir dağıtıcıyla değiştirildi ve CSP artık `script-src` içinde `'unsafe-inline'` içermiyor (`sha256` özeti); davranış eşdeğerliği uygulamanın 12 durumunda otomatik olarak doğrulandı (eski ve yeni sürümde tetiklenen 6.800'den fazla olay, aynı çağrılar ve argümanlar, 0 fark) ve CSP etkinken de doğrulandı (0 hata, 0 ihlal). Model kataloğu artık dil değiştiğinde yeniden oluşturuluyor ("tarayıcıda çalışır", "Tarayıcıda yerel" etiketleri, akıl yürütme grupları artık eski dilde kalmıyor), Ayarlar'daki sağlayıcı rehberlerinin İngilizce çevirisi var (diğer dillerde Romence kalıyor), destek bileşeninin etiketi ve aria-label'ları 7 dile çevrildi, OpenAI/Anthropic rehberlerindeki deneme kredisi teklifleri vaat olarak değil değişken olarak ifade edildi ("siteyi kontrol edin").
- **11 Ekim 2026** — karşılama ekranı dil değiştiğinde yeniden oluşturuluyor (önceden İngilizce/Fransızca vb. arayüzde Romence kalıyordu); başlık artık dayanıksız modelleri listelemiyor (GPT-4, Llama 70B, DeepSeek R1…); DuckDuckGo rehberi tarihlendi ve kullanımdan kalkmış modeller hakkında bir uyarı taşıyor; "Keşfet" bölümünde ücretsiz planların değişmesine dair tarihli bir not; internet gerektiren bir model seçtiğinizde ağ hatası yerine açık bir "çevrimdışısınız" iletisi (7 dilde); 360 px'te artık yatay taşma yok (üst çubuk, Hukuki sayfa).
- Erişilebilirlik: içerik `main` içindedir (Hukuki sayfa dahil), görsel olarak gizli bir `h1` başlığı, düzeltilmiş başlık sırası, destek bileşeninde `complementary` rolü; axe-core: Sohbet, Keşfet, İpuçları ve Hukuki sayfalarında 1280×800 ve 360×740'ta 0 ihlal. 113 satır içi `onclick`/`onchange` özniteliği kaldı (CSP `'unsafe-inline'` değerine izin veriyor; kapsamlı regresyon testleri olmadan bunları yeniden düzenlemek riskli olurdu). Uygulamanın sürüm numarası yok.
