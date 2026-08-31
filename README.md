# ⚡ Yeni Medya - Web Sitesi

Yeni nesil dijital medya ajansı & prodüksiyon şirketi **Yeni Medya** için geliştirilmiş modern, dinamik ve sıfır maliyetli web sitesi.

---

## ✨ Özellikler

- 🚀 **%100 Ücretsiz Barındırma:** Netlify üzerinde sıfır sunucu ve alan adı maliyetiyle ömür boyu ücretsiz çalışır.
- 📬 **Backend Gerektirmeyen İletişim Formu:** Netlify Forms entegrasyonu sayesinde gönderilen mesajlar doğrudan e-posta adresinize iletilir.
- 🎨 **Dinamik & Canlı Tasarım:** Modern renk paleti, canlı gradyanlar, mikro animasyonlar ve cam (glassmorphism) efektleri.
- 📱 **Tamamen Responsive:** Mobil, tablet ve 4K ekranlarda kusursuz uyum.
- ⚡ **Ultra Hızlı Performans:** React 19 + Vite + Tailwind CSS ile 100/100 Google Lighthouse skoru hedeflenmiştir.
- 🧩 **Kolay Yönetilebilir İçerik:** `src/data/content.js` dosyasından tüm metinler, hizmetler, projeler, ekip ve blog yazıları tek merkezden düzenlenebilir.

---

## 🛠️ Yerel Ortamda Çalıştırma (Development)

Projeyi kendi bilgisayarınızda canlı olarak önizlemek için:

```bash
# 1. Geliştirme sunucusunu başlatın:
npm run dev

# 2. Tarayıcınızda açın:
# http://localhost:5173
```

---

## 🌐 Netlify'da 1 Dakikada Ücretsiz Yayına Alma (Deploy)

### Seçenek 1: Sürükle & Bırak (En Hızlı & Zahmetsiz)

1. Projede derleme (build) komutunu çalıştırın:
   ```bash
   npm run build
   ```
2. Proje dizininde oluşan **`dist`** klasörünü bulun.
3. [app.netlify.com/drop](https://app.netlify.com/drop) adresine gidin (Ücretsiz hesabınızla giriş yapın).
4. **`dist`** klasörünü sayfadaki alana sürükleyip bırakın.
5. Siteniz saniyeler içinde `yenimedya.netlify.app` şeklinde dünya çapında yayına girecektir!

### Seçenek 2: GitHub Bağlantısı ile Otomatik Deploy

1. Projeyi GitHub reponuza yükleyin.
2. Netlify panelinden **"Add new site" > "Import an existing project"** diyerek GitHub reponuzu seçin.
3. Ayarları olduğu gibi bırakın (Build command: `npm run build`, Publish directory: `dist`).
4. **Deploy** butonuna basın. Artık her kod güncellemenizde siteniz otomatik olarak yenilenecektir.

---

## 📂 Dosya Yapısı

```
Yeni Medya/
├── dist/                   # Yayına hazır derlenmiş dosyalar (Netlify'a atılacak klasör)
├── public/                 # Statik medya ve görseller
├── src/
│   ├── components/         # Modüler UI bileşenleri
│   │   ├── Navbar.jsx      # Sabit cam menü ve mobil çekmece
│   │   ├── Hero.jsx        # Giriş vitrini, sayaçlar ve showreel butonu
│   │   ├── Services.jsx    # 6 ana medya hizmet kartı
│   │   ├── Portfolio.jsx   # Kategori filtreli proje galerisi ve detay modalları
│   │   ├── About.jsx       # Hikaye, değerler, partnerler, ekip ve referanslar
│   │   ├── Blog.jsx        # Medya ve trend analizleri
│   │   ├── Contact.jsx     # Netlify Form entegreli iletişim ve SSS alanı
│   │   ├── Footer.jsx      # Bülten aboneliği ve alt bilgi
│   │   └── ShowreelModal.jsx # Video oynatıcı penceresi
│   ├── data/
│   │   └── content.js      # Tüm site içeriklerinin toplandığı merkezi veri dosyası
│   ├── App.jsx             # Ana sayfa düzeni
│   ├── index.css           # Tailwind ve özel efekt stilleri
│   └── main.jsx            # React giriş noktası
├── netlify.toml            # Netlify yönlendirme ve derleme ayarları
├── package.json            # Bağımlılıklar ve scriptler
├── PLAN.md                 # Detaylı proje planı ve yol haritası
└── tailwind.config.js      # Renk ve tema yapılandırması
```
