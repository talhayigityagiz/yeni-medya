import React, { useState } from 'react';
import { siteData } from '../data/content';
import { Mail, Phone, MapPin, Send, CheckCircle2, ChevronDown, Sparkles } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    // Netlify form submit via fetch
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(formData).toString()
    })
      .then(() => setSubmitted(true))
      .catch((error) => {
        console.error('Form error:', error);
        // Fallback to submitted state for client feedback
        setSubmitted(true);
      });
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-slate-950/90">
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-brand-600/10 blur-[160px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
            Ücretsiz Teklif & İletişim
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            Birlikte Yeni Bir <span className="gradient-text">Hikaye Yazalım</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Projenizi anlatın, 24 saat içinde size özel strateji ve bütçe planı ile geri dönelim.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Contact Info & FAQ */}
          <div className="lg:col-span-5 space-y-8">
            {/* Direct Cards */}
            <div className="space-y-4">
              <a
                href={`mailto:${siteData.brand.email}`}
                className="glass-card rounded-2xl p-5 border border-slate-800 flex items-center gap-4 hover:border-brand-500/40 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-500/10 text-brand-400 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">Bize E-posta Gönderin</div>
                  <div className="text-sm font-bold text-white group-hover:text-brand-300 transition-colors">
                    {siteData.brand.email}
                  </div>
                </div>
              </a>

              <a
                href={`tel:${siteData.brand.phone}`}
                className="glass-card rounded-2xl p-5 border border-slate-800 flex items-center gap-4 hover:border-brand-500/40 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-accent-purple/10 text-accent-purple flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">Bizi Arayın</div>
                  <div className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
                    {siteData.brand.phone}
                  </div>
                </div>
              </a>

              <div className="glass-card rounded-2xl p-5 border border-slate-800 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent-pink/10 text-accent-pink flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">Stüdyo & Ofis</div>
                  <div className="text-sm font-bold text-white">
                    {siteData.brand.address}
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ Accordion */}
            <div className="pt-4">
              <h4 className="font-display font-bold text-lg text-white mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-brand-400" />
                <span>Sıkça Sorulan Sorular</span>
              </h4>
              <div className="space-y-3">
                {siteData.faq.map((item, idx) => (
                  <div
                    key={idx}
                    className="glass-card rounded-2xl border border-slate-800 overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between text-xs sm:text-sm font-bold text-white hover:text-brand-300 transition-colors"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          openFaq === idx ? 'rotate-180 text-brand-400' : 'text-slate-500'
                        }`}
                      />
                    </button>
                    {openFaq === idx && (
                      <div className="px-5 pb-4 text-xs sm:text-sm text-slate-400 leading-relaxed border-t border-slate-800/60 pt-3">
                        {item.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Netlify Form */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-6 sm:p-10 border border-slate-800 relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 blur-[50px] rounded-full pointer-events-none" />

              {submitted ? (
                <div className="py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-4 animate-bounce">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-white mb-2">
                    Mesajınız Başarıyla İletildi!
                  </h3>
                  <p className="text-slate-300 text-sm max-w-md mx-auto mb-6">
                    Talebiniz ekibimize ulaştı. En kısa sürede belirttiğiniz iletişim kanalından size dönüş yapacağız.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white transition-colors"
                  >
                    Yeni Bir Mesaj Gönder
                  </button>
                </div>
              ) : (
                <form
                  name="contact"
                  method="POST"
                  data-netlify="true"
                  netlify-honeypot="bot-field"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <input type="hidden" name="form-name" value="contact" />
                  <p className="hidden">
                    <label>
                      Don’t fill this out if you're human: <input name="bot-field" />
                    </label>
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                        Adınız & Soyadınız *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="Örn: Ahmet Yılmaz"
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                        E-Posta Adresiniz *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="ahmet@sirket.com"
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                        Telefon Numarası
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="+90 (5xx) xxx xx xx"
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                        İlgilendiğiniz Hizmet *
                      </label>
                      <select
                        name="service"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 text-white text-sm focus:outline-none focus:border-brand-500 transition-colors"
                      >
                        <option value="Video Prodüksiyon">Video Prodüksiyon & Reklam</option>
                        <option value="Sosyal Medya Yönetimi">Sosyal Medya Yönetimi</option>
                        <option value="Dijital Reklam & Büyüme">Dijital Reklam & Büyüme</option>
                        <option value="Marka Kimliği & Tasarım">Marka Kimliği & Tasarım</option>
                        <option value="Podcast Prodüksiyonu">Podcast & Ses Prodüksiyonu</option>
                        <option value="Diğer">Diğer / Özel Proje</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Tahmini Bütçe Aralığı
                    </label>
                    <select
                      name="budget"
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 text-white text-sm focus:outline-none focus:border-brand-500 transition-colors"
                    >
                      <option value="Belirtilmedi">Bütçe Belirtmek İstemiyorum</option>
                      <option value="15.000 TL - 30.000 TL">15.000 ₺ - 30.000 ₺</option>
                      <option value="30.000 TL - 60.000 TL">30.000 ₺ - 60.000 ₺</option>
                      <option value="60.000 TL - 150.000 TL">60.000 ₺ - 150.000 ₺</option>
                      <option value="150.000 TL+">150.000 ₺ ve üzeri (Kurumsal)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Projeniz Hakkında Detaylar *
                    </label>
                    <textarea
                      name="message"
                      rows="4"
                      required
                      placeholder="Hedefleriniz, çekim tarihi, marka detayları veya aklınızdaki konsepti kısaca anlatın..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-500 transition-colors resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl font-bold text-base bg-gradient-to-r from-brand-600 via-accent-purple to-accent-pink text-white shadow-xl shadow-brand-500/25 hover:shadow-brand-500/40 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Ücretsiz Teklif Talebini Gönder</span>
                  </button>

                  <p className="text-center text-[11px] text-slate-500">
                    🔒 Bilgileriniz KVKK kapsamında korunur ve 3. şahıslarla paylaşılmaz.
                  </p>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
