# 🚀 Yeni Medya - Web Sitesi Proje Planı & Yol Haritası

Bu doküman, **Yeni Medya** ajans/medya şirketi web sitesinin sıfır maliyetle, en hızlı ve zahmetsiz şekilde hayata geçirilmesi için hazırlanan detaylı mimari, içerik ve yayınlama planıdır.

---

## 📌 1. Proje Özeti & Vizyon

- **Marka Adı:** Yeni Medya
- **Proje Amacı:** Dijital çağın gereksinimlerine uygun, modern, dinamik ve etkileyici bir kurumsal medya ajansı & portfolyo vitrini.
- **Hedef Kitle:** Markalar, içerik üreticileri, reklamverenler, kurumsal iş ortakları ve dijital medya çözümü arayan potansiyel müşteriler.
- **Temel Strateji:** Sıfır sunucu ve alan adı maliyeti (100% Ücretsiz), bakım gerektirmeyen statik mimari, üst düzey hız ve modern görsel deneyim.

---

## 🎨 2. Görsel Dil & Tasarım Sistemi

- **Tasarım Stili:** Dinamik, enerjik ve renkli modern medya tarzı.
- **Renk Paleti:**
  - **Ana Renk (Primary):** Canlı Elektrik Mavisi & İndigo (`#3B82F6` / `#6366F1`)
  - **İkincil / Vurgu (Accent):** Enerjik Neon Fuşya / Mor & Turuncu Geçişleri (`#EC4899`, `#F59E0B`)
  - **Zemin:** Temiz Açık/Koyu uyumlu nötr tonlar (`#0F172A` / `#F8FAFC`)
- **Tipografi:** Modern, okunaklı grotesk sans-serif fontlar (Inter, Plus Jakarta Sans veya Outfit).
- **Etkileşim:** Hover efektleri, yumuşak geçişler, kart animasyonları (Framer Motion / Tailwind Animate), interaktif filtrelemeler.

---

## 🧱 3. Sayfa Yapısı & Bölümler

Web sitesi, modern tek sayfa (Single Page Application - Landing Page) akışı veya çok sayfalı modüler yapıda kurgulanacaktır:

### 1. Header & Navigasyon
- Logo (Yeni Medya)
- Hızlı Menü (Hakkımızda, Hizmetler, Portfolyo/Projeler, Ekip, Blog/Haberler, İletişim)
- "Teklif Al / İletişime Geç" CTA (Call-to-Action) Butonu

### 2. Hero Bölümü (Giriş Vitrini)
- Çarpıcı ana başlık (Örn: *"Yeni Nesil Dijital Hikayeler & Medya Çözümleri"*).
- Dinamik alt başlık ve animasyonlu butonlar.
- Medya/Video showreel veya interaktif görsel öge.
- İstatistik sayaçları (Örn: +50 Tamamlanan Proje, +1M Erişim, %100 Müşteri Memnuniyeti).

### 3. Hizmetlerimiz (Services)
- **Video & Prodüksiyon:** Tanıtım filmleri, YouTube içerikleri, reklam çekimleri.
- **Sosyal Medya Yönetimi:** Strateji, içerik planlama, hesap yönetimi.
- **Dijital Reklam & Pazarlama:** Meta & Google reklam yönetimi, büyüme stratejileri.
- **Grafik Tasarım & Markalama:** Kurumsal kimlik, görsel tasarım, motion graphics.
- **Podcast & Ses:** Sesli içerik üretimi, stüdyo kayıt ve dağıtım.

### 4. Portfolyo & Başarı Hikayeleri (Portfolio / Works)
- Kategori filtreleme (Tümü, Video, Tasarım, Sosyal Medya, Reklam).
- Görsel kartlar, proje detay modalları veya sayfaları.
- Müşteri adı, tamamlanan iş, kullanılan araçlar ve elde edilen sonuçlar.

### 5. Hakkımızda & Ekip (About & Team)
- Yeni Medya vizyonu, misyonu ve değerleri.
- Çekirdek ekip üyeleri (Fotoğraf, Rol, Sosyal Medya ikonları).
- Çalıştığımız markalar / Referans logoları carouseli.

### 6. Blog & Medya Dünyasından Haberler (Insights / News)
- Markdown tabanlı, kolayca yeni yazı eklenebilen dinamik blog kartları.
- Okuma süresi, kategori ve yayın tarihi etiketleri.

### 7. İletişim & Teklif Formu (Contact & Lead Generation)
- **Netlify Forms Entegrasyonu:** Arka plan sunucusu gerektirmeyen, doğrudan e-posta adresinize düşen ücretsiz iletişim formu.
- İletişim bilgileri: E-posta, telefon, konum, sosyal medya hesapları (Instagram, LinkedIn, YouTube, X).
- Hızlı teklif formu (İsim, E-posta, Hizmet Türü, Bütçe Aralığı, Mesaj).

### 8. Footer (Alt Bilgi)
- Logo & kısa slogan, hızlı linkler, yasal metinler (KVKK, Gizlilik), telif hakkı.

---

## 🛠️ 4. Teknoloji Yığını (Tech Stack)

| Katman | Seçilen Teknoloji | Neden Seçildi? |
|---|---|---|
| **Framework / Kütüphane** | **React + Vite** veya **Astro** | Aşırı hızlı yüklenme süreleri, modern bileşen yapısı, sıfır karmaşıklık. |
| **Stil / Tasarım** | **Tailwind CSS** | Hızlı, esnek ve dinamik renk/stil yönetimi. |
| **İkon Seti** | **Lucide Icons** | Hafif, modern ve zengin medya ikonları. |
| **Animasyonlar** | **Framer Motion / CSS Keyframes** | Akıcı mikro etkileşimler ve kart animasyonları. |
| **İçerik Sistemi** | **Statik Markdown / JSON** | Veritabanı ve sunucu maliyeti olmadan kolay içerik güncelleme. |
| **İletişim Formu** | **Netlify Forms / Web3Forms** | Sıfır backend kodu, spam korumalı, anında e-posta bildirimi (100% ücretsiz). |
| **Hosting & Domain** | **Netlify** | Ücretsiz SSL sertifikası, küresel CDN, anında deploy, `yenimedya.netlify.app` ücretsiz alan adı. |

---

## 📋 5. Uygulama Adımları & Yol Haritası

### Faz 1: Proje Kurulumu ve Altyapı
- [ ] Modern proje iskeletinin oluşturulması (Vite + React + Tailwind CSS + Lucide Icons).
- [ ] Renk paletinin, tipografinin ve temel stillerin tanımlanması.
- [ ] Netlify yapılandırma dosyalarının (`netlify.toml`) hazırlanması.

### Faz 2: Bileşenlerin ve Sayfa Bölümlerinin Geliştirilmesi
- [ ] `Navbar` & `Footer` bileşenleri.
- [ ] `Hero` bölümü ve dinamik istatistik kartları.
- [ ] `Services` (Hizmetler) interaktif kartları.
- [ ] `Portfolio` (Projeler) filtreli galeri yapısı.
- [ ] `AboutUs` & `Team` (Hakkımızda & Ekip) bileşenleri.
- [ ] `Blog` (Yazılar & Haberler) yapısı.
- [ ] `ContactForm` (Netlify Forms uyumlu iletişim formu).

### Faz 3: İçerik Yerleşimi & Görsel Zenginleştirme
- [ ] Yeni Medya'ya özel örnek metinler, hizmet detayları ve sahte portfolyo verilerinin eklenmesi.
- [ ] Canlı renk geçişleri, mikro animasyonlar ve hover efektlerinin cilalanması.
- [ ] Mobil, tablet ve masaüstü duyarlılık (responsive) testleri.

### Faz 4: Netlify Ücretsiz Dağıtım (Deployment) Kılavuzu
- [ ] Projenin derlenmesi (`npm run build`).
- [ ] Netlify'a tek tıkla yükleme (Drag & Drop veya GitHub bağlantısı) kılavuzunun hazırlanması.
- [ ] Form bildirimlerinin e-postaya yönlendirilmesi ayarları.

---

## 🌐 6. Ücretsiz Yayınlama (Deploy) Rehberi

Site tamamlandığında yayına almak için izlenecek en zahmetsiz 2 yöntem:

1. **Yöntem A (En Kolay - 1 Dakika): Netlify Drop**
   - Projede `npm run build` komutu çalıştırılır.
   - Oluşan `dist` klasörü [app.netlify.com/drop](https://app.netlify.com/drop) sayfasına sürüklenip bırakılır.
   - Siteniz anında `yenimedya.netlify.app` olarak dünya çapında yayına girer!

2. **Yöntem B (Otomatik - GitHub Entegrasyonu):**
   - Proje GitHub reposuna pushlanır.
   - Netlify hesabı ile repo bağlanır; her kod güncellemesinde site otomatik olarak güncellenir.
