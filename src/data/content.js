export const siteData = {
  brand: {
    name: "Yeni Medya",
    tagline: "Geleceğin Dijital Hikayelerini Bugünden Tasarlıyoruz",
    description: "Yeni Medya; video prodüksiyon, sosyal medya yönetimi, performans pazarlaması ve yaratıcı tasarım çözümleri sunan yeni nesil dijital medya ajansıdır.",
    established: "2024",
    email: "iletisim@yenimedya.com",
    phone: "+90 (555) 012 34 56",
    address: "Levent, Büyükdere Cad. No: 195, Beşiktaş / İstanbul",
    social: {
      instagram: "https://instagram.com",
      youtube: "https://youtube.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      tiktok: "https://tiktok.com",
    }
  },

  navLinks: [
    { name: "Ana Sayfa", href: "#hero" },
    { name: "Hizmetlerimiz", href: "#services" },
    { name: "Portfolyo", href: "#portfolio" },
    { name: "Hakkımızda", href: "#about" },
    { name: "Ekip", href: "#team" },
    { name: "Blog", href: "#blog" },
    { name: "İletişim", href: "#contact" },
  ],

  hero: {
    badge: "⚡ 2026 Yeni Nesil Medya & İçerik Ajansı",
    titleStart: "Hikayenizi Dijitalde",
    titleHighlight: "Dev Bir Etkiye",
    titleEnd: "Dönüştürün.",
    subtitle: "Geleneksel medya sınırlarını aşıyoruz. Viral video prodüksiyonları, veri odaklı reklam stratejileri ve büyüleyici görsel kimliklerle markanızı zirveye taşıyoruz.",
    ctaPrimary: "Hemen Proje Başlatın",
    ctaSecondary: "Showreel İzle",
    stats: [
      { value: "150+", label: "Tamamlanan Proje" },
      { value: "25M+", label: "Organik Video Erişimi" },
      { value: "%98", label: "Müşteri Memnuniyeti" },
      { value: "12+", label: "Sektör Ödülü & Adaylık" }
    ]
  },

  services: [
    {
      id: "video-production",
      icon: "Video",
      title: "Video Prodüksiyon & Sinema",
      badge: "En Çok Tercih Edilen",
      color: "from-blue-500 to-indigo-600",
      description: "4K/6K sinematik reklam filmleri, kurumsal tanıtım videoları, YouTube içerik serileri ve sosyal medya reels çekimleri.",
      features: [
        "Sinematik Reklam & Lansman Filmleri",
        "Drone & Havadan 4K Çekimler",
        "YouTube & Podcast Stüdyo Çekimi",
        "Profesyonel Kurgu, Ses & Renk (Color Grading)"
      ]
    },
    {
      id: "social-media",
      icon: "Share2",
      title: "Sosyal Medya & İçerik Stratejisi",
      badge: "Büyüme Odaklı",
      color: "from-pink-500 to-rose-600",
      description: "Algoritmalara meydan okuyan trend odaklı Reels, TikTok ve Instagram içerik planlaması ve topluluk yönetimi.",
      features: [
        "Aylık Trend & İçerik Takvimi",
        "Kısa Format (Shorts/Reels/TikTok) Uzmanlığı",
        "Influencer & Creator İşbirlikleri",
        "Topluluk & Kriz Yönetimi"
      ]
    },
    {
      id: "performance-ads",
      icon: "TrendingUp",
      title: "Dijital Reklam & Büyüme (Growth)",
      badge: "ROI Garantili",
      color: "from-amber-500 to-orange-600",
      description: "Meta Ads, Google Ads ve TikTok Ads platformlarında harcanan her kuruşu ölçülebilir satış ve etkileşime dönüştüren reklam yönetimi.",
      features: [
        "Veri Odaklı A/B Reklam Testleri",
        "Yeniden Pazarlama (Retargeting) Hunileri",
        "Dönüşüm Oranı Optimizasyonu (CRO)",
        "Haftalık & Aylık ROI Raporlaması"
      ]
    },
    {
      id: "branding-design",
      icon: "Palette",
      title: "Marka Kimliği & Motion Design",
      badge: "Yaratıcı",
      color: "from-purple-500 to-indigo-700",
      description: "Akılda kalıcı logo tasarımı, kurumsal kimlik kılavuzları, 3D animasyonlar ve modern 2D hareketli grafikler.",
      features: [
        "Logo & Tipografi Tasarımı",
        "3D Ürün Render & Animasyon",
        "Sosyal Medya Görsel Şablon Seti",
        "Motion Graphics & İntro/Outro"
      ]
    },
    {
      id: "podcast-audio",
      icon: "Mic",
      title: "Podcast & Ses Prodüksiyonu",
      badge: "Trend",
      color: "from-cyan-500 to-blue-600",
      description: "Markanız için özel konseptli sesli ve görüntülü podcast serileri, jingle tasarımı ve profesyonel ses miksajı.",
      features: [
        "Ses Yalıtımlı Stüdyo Kaydı",
        "Spotify & Apple Podcasts Dağıtımı",
        "Özel Jingle & Ses Efekt Tasarımı",
        "Video Podcast Çoklu Kamera Kaydı"
      ]
    },
    {
      id: "web-development",
      icon: "Code2",
      title: "Web & Dijital Deneyim",
      badge: "Teknoloji",
      color: "from-emerald-500 to-teal-600",
      description: "Ultra hızlı, mobil uyumlu, SEO dostu ve estetik web siteleri ile dijital varlığınızı kusursuz kılın.",
      features: [
        "Özel Tasarım & Sıfır Kod Şişkinliği",
        "Aşırı Hızlı Yüklenme & Google Lighthouse 100",
        "Mobil Öncelikli (Mobile-First) Mimari",
        "Gelişmiş SEO & Analitik Entegrasyonu"
      ]
    }
  ],

  portfolioCategories: ["Tümü", "Video Prodüksiyon", "Sosyal Medya", "Reklam & Büyüme", "Marka & Tasarım"],

  portfolio: [
    {
      id: 1,
      title: "Nexus Tech Lansman Filmi",
      category: "Video Prodüksiyon",
      client: "Nexus Global",
      metric: "+1.2M İzlenme",
      image: "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=800&q=80",
      description: "Yapay zeka donanım şirketi için hazırlanan 4K 60fps sinematik 3D ve canlı çekim hibrit lansman videosu.",
      tags: ["Sinematik", "3D Motion", "4K Video"]
    },
    {
      id: 2,
      title: "Pulse Energy Sosyal Medya Kampanyası",
      category: "Sosyal Medya",
      client: "Pulse Beverages",
      metric: "%340 Etkileşim Artışı",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80",
      description: "Gen Z kitlesine yönelik 30 günlük TikTok & Reels serisi. 4 video organik olarak viral listesine girdi.",
      tags: ["Reels", "TikTok", "Viral İçerik"]
    },
    {
      id: 3,
      title: "Aura Moda Kurumsal Yenilenme",
      category: "Marka & Tasarım",
      client: "Aura Istanbul",
      metric: "Uluslararası Tasarım Ödülü",
      image: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=800&q=80",
      description: "Sürdürülebilir lüks moda markasının logo, ambalaj ve dijital tasarım kimliğinin baştan yaratılması.",
      tags: ["Branding", "Tipografi", "Ambalaj"]
    },
    {
      id: 4,
      title: "Vortex Gaming E-Ticaret Reklam Stratejisi",
      category: "Reklam & Büyüme",
      client: "Vortex Peripherals",
      metric: "4.8x ROAS (Reklam Getirisi)",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80",
      description: "Meta ve Google Performance Max kampanyaları ile 3 ayda satış hacmini 3 katına çıkaran reklam optimizasyonu.",
      tags: ["Meta Ads", "Google Ads", "Growth"]
    },
    {
      id: 5,
      title: "Geleceğin Sesleri Podcast Serisi",
      category: "Video Prodüksiyon",
      client: "InnoVenture",
      metric: "Top 5 Spotify Listesi",
      image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80",
      description: "Girişimcilik ve teknoloji odaklı haftalık 12 bölümlük stüdyo video podcast çekim ve dağıtım yönetimi.",
      tags: ["Podcast", "Stüdyo", "Audio"]
    },
    {
      id: 6,
      title: "Kozmik Kahve Marka & İllüstrasyon Dünyası",
      category: "Marka & Tasarım",
      client: "Cosmic Roastery",
      metric: "+85 Marka Bilinirliği",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80",
      description: "3. dalga kahve zinciri için hazırlanan canlı renkli karakter illüstrasyonları ve dinamik menü tasarımları.",
      tags: ["İllüstrasyon", "Motion", "Menü Tasarımı"]
    }
  ],

  about: {
    tag: "BİZ KİMİZ?",
    title: "Medyanın Yeni Kurallarını Yazan Yaratıcı Bir Güç",
    paragraph1: "Yeni Medya, klasik reklam ajansı kalıplarını reddeden; hız, estetik ve algoritma zekasını bir araya getiren bağımsız bir dijital medya üreticisidir.",
    paragraph2: "Her gün değişen sosyal medya dinamiklerini, en yeni video teknolojilerini ve kullanıcı davranışlarını derinlemesine analiz ediyoruz. Amacımız sadece içerik üretmek değil; konuşulan, paylaşılan ve kalıcı iz bırakan kültürel anlar yaratmaktır.",
    values: [
      {
        title: "Hız & Çeviklik",
        desc: "Trendler saatler içinde eskir. Fikirden yayına rekor sürede geçen esnek prodüksiyon hızı."
      },
      {
        title: "Yüksek Görsel Standart",
        desc: "Her karede sinematik kalite, kusursuz renk ve dikkat çeken tasarım disiplini."
      },
      {
        title: "Ölçülebilir Sonuçlar",
        desc: "Boş vaatler değil; izlenme sayıları, dönüşüm oranları ve gerçek marka büyümesi."
      },
      {
        title: "Yaratıcı Cesaret",
        desc: "Herkesin yaptığını değil, sektörde fark yaratan cesur ve yenilikçi fikirleri hayata geçiririz."
      }
    ]
  },

  team: [
    {
      name: "Deniz Yılmaz",
      role: "Kurucu & Kreatif Direktör",
      bio: "10+ yıllık ödüllü yönetmenlik ve dijital kampanya tecrübesi.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      social: { linkedin: "#", instagram: "#" }
    },
    {
      name: "Kaan Demir",
      role: "Baş Prodüktör & Görüntü Yönetmeni",
      bio: "Red & Arri kameralar ve ileri düzey drone çekimlerinde uzman.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      social: { linkedin: "#", instagram: "#" }
    },
    {
      name: "Selin Kaya",
      role: "Sosyal Medya & Büyüme Lideri",
      bio: "Milyonluk hesapların arkasındaki viral stratejist ve içerik mimarı.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
      social: { linkedin: "#", instagram: "#" }
    },
    {
      name: "Efe Arslan",
      role: "Motion Designer & 3D Sanatçısı",
      bio: "Blender, Cinema4D ve After Effects ile görsel dünyalar inşa ediyor.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
      social: { linkedin: "#", instagram: "#" }
    }
  ],

  clients: [
    "Nexus Corp", "Pulse Drinks", "Aura Istanbul", "Vortex Gaming", "InnoVenture", "Cosmic Coffee", "HyperScale", "NovaFintech"
  ],

  testimonials: [
    {
      quote: "Yeni Medya ile çalışmaya başladıktan sonra sosyal medya etkileşimlerimiz %300 arttı. Prodüksiyon kaliteleri gerçekten uluslararası seviyede.",
      author: "Mert Karaca",
      title: "Pazarlama Direktörü, Nexus Corp",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80"
    },
    {
      quote: "Lansman filmimiz tam olarak hayal ettiğimiz o dinamik ve fütüristik ruha sahipti. Harika bir ekip ve inanılmaz bir teslimat hızı!",
      author: "Zeynep Aksoy",
      title: "Kurucu Ortak, Pulse Global",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80"
    },
    {
      quote: "Dijital reklam bütçemizi ilk defa bu kadar verimli ve yüksek ROI ile yönettik. Ekibin ilgisi ve raporlaması kusursuzdu.",
      author: "Burak Çetin",
      title: "Genel Müdür, Vortex Gaming",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80"
    }
  ],

  blog: [
    {
      id: 1,
      title: "2026'da Sosyal Medyada Viral Olmanın 5 Altın Kuralı",
      category: "Sosyal Medya",
      readTime: "4 dk okuma",
      date: "15 Ağustos 2026",
      summary: "Değişen algoritmalar, kısa video stratejileri ve ilk 3 saniyenin hayati önemi üzerine güncel rehber.",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 2,
      title: "Yapay Zeka Destekli Video Prodüksiyonunun Geleceği",
      category: "Prodüksiyon & AI",
      readTime: "6 dk okuma",
      date: "08 Ağustos 2026",
      summary: "Yapay zeka araçlarının kurgu, renk ve görsel efekt süreçlerine entegrasyonu ve ajansların yeni iş akışları.",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 3,
      title: "Markalar Neden Podcast Yayıncılığına Yatırım Yapmalı?",
      category: "İçerik Stratejisi",
      readTime: "5 dk okuma",
      date: "28 Temmuz 2026",
      summary: "Sesli içeriklerin marka sadakati oluşturmadaki benzersiz gücü ve Türkiye podcast dinleyici istatistikleri.",
      image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=600&q=80"
    }
  ],

  faq: [
    {
      q: "Bir projenin tamamlanma süresi ne kadardır?",
      a: "Projenin kapsamına bağlı olarak video prodüksiyonlarımız ortalama 5-10 iş günü, marka kimliği tasarımları 7-14 iş günü, sosyal medya aylık planlamaları ise anında aktif hale getirilmektedir."
    },
    {
      q: "Farklı şehirlerdeki veya yurt dışındaki markalarla çalışıyor musunuz?",
      a: "Evet! İstanbul merkezli stüdyomuzun yanı sıra hem Türkiye'nin dört bir yanındaki hem de Avrupa ve Orta Doğu'daki global müşterilerimizle uzaktan ve yerinde çekimlerle çalışıyoruz."
    },
    {
      q: "Proje bütçelendirmesi nasıl belirleniyor?",
      a: "Her markanın hedefi ve ihtiyaç duyduğu prodüksiyon ekibi farklıdır. İhtiyacınıza en uygun esnek paketler veya özel bütçe planları hazırlıyoruz. Teklif formundan hemen tahmini bütçenizi iletebilirsiniz."
    },
    {
      q: "Netlify ve web barındırma ücreti ödeyecek miyim?",
      a: "Hayır, hazırladığımız modern statik mimari sayesinde web siteniz Netlify'ın küresel bulut ağında %100 ücretsiz, hızlı ve SSL sertifikalı olarak ömür boyu yayınlanır."
    }
  ]
};
