import React, { useState, useRef } from 'react';
import { X, ChevronDown, CheckCircle, AlertTriangle, FileText, ArrowDown } from 'lucide-react';

export default function ContractModal({ isOpen, onClose }) {
  const [name, setName] = useState('');
  const [hasScrolledToBottom, setHasScrolledToBottom] = useState(false);
  const [isSigned, setIsSigned] = useState(false);
  const scrollContainerRef = useRef(null);

  if (!isOpen) return null;

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = scrollContainerRef.current;
      if (scrollTop + clientHeight >= scrollHeight - 30) {
        setHasScrolledToBottom(true);
      }
    }
  };

  const scrollToBottom = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        top: scrollContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
      setHasScrolledToBottom(true);
    }
  };

  const handleSign = (e) => {
    e.preventDefault();
    if (name.trim().length > 2) {
      setIsSigned(true);
    }
  };

  const resetAndClose = () => {
    setIsSigned(false);
    setName('');
    setHasScrolledToBottom(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/70">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-brand-500/20 text-brand-400 flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display font-bold text-base text-white">
                Yeni Medya - Farkındalık ve Hizmet Sözleşmesi
              </h3>
              <p className="text-[11px] text-slate-400">Resmi Taahhütname & Katılım Koşulları</p>
            </div>
          </div>
          <button
            onClick={resetAndClose}
            className="p-1.5 rounded-full bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Container */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="p-6 sm:p-8 overflow-y-auto space-y-6 text-slate-300 text-sm leading-relaxed flex-grow scroll-smooth"
        >
          {isSigned ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-2 animate-bounce">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h4 className="font-display font-bold text-2xl text-white">
                Sözleşme Başarıyla İmzalandı!
              </h4>
              <p className="text-slate-300 text-sm max-w-md mx-auto">
                Sayın <span className="text-white font-bold">{name}</span>, Farkındalık ve Hizmet Sözleşmeniz sisteme kaydedilmiştir. Belgeleriniz tarafınıza iletilecektir.
              </p>
              <div className="pt-4">
                <button
                  onClick={resetAndClose}
                  className="px-8 py-3 rounded-full bg-brand-600 text-white font-bold text-xs hover:bg-brand-500 transition-colors"
                >
                  Pencereyi Kapat
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Sözleşme Maddeleri */}
              <div className="border-b border-slate-800 pb-4">
                <h4 className="font-bold text-white text-base mb-2">1. TARAFLAR VE SÖZLEŞMENİN AMACI</h4>
                <p className="text-xs sm:text-sm text-slate-400">
                  İşbu sözleşme, **Yeni Medya Dijital Prodüksiyon ve Danışmanlık Hizmetleri** (bundan sonra "Şirket" olarak anılacaktır) ile bu sözleşmeyi onaylayan ve imzalayan kişi (bundan sonra "Katılımcı / Danışan" olarak anılacaktır) arasında akdedilmiştir. Sözleşmenin amacı, Yeni Medya bünyesinde sunulan ileri düzey medya, dijital içerik farkındalığı, stratejik mentorluk ve kurumsal eğitim süreçlerinin hukuki ve mali çerçevesini belirlemektir.
                </p>
              </div>

              <div className="border-b border-slate-800 pb-4">
                <h4 className="font-bold text-white text-base mb-2">2. FARKINDALIK VE DANIŞMANLIK SÜREÇLERİ</h4>
                <p className="text-xs sm:text-sm text-slate-400">
                  Katılımcı, Yeni Medya tarafından sunulan metodolojileri, stratejik analizleri, yapay zeka entegrasyonlarını ve video prodüksiyon iş akışlarını kapsayan özel farkındalık programına dahil olmayı kabul eder. Süreç boyunca sağlanan tüm yazılı, görsel ve dijital materyaller Şirket'in fikri mülkiyetindedir; üçüncü şahıslarla paylaşılamaz veya çoğaltılamaz.
                </p>
              </div>

              <div className="border-b border-slate-800 pb-4">
                <h4 className="font-bold text-white text-base mb-2">3. EĞİTİM VE HİZMET BEDELİ ÖDEME TAAHHÜDÜ</h4>
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 font-medium">
                  Katılımcı, işbu farkındalık ve mentorluk programı kapsamında belirlenen toplam <span className="text-brand-400 font-bold text-base">22.000 TL (Yirmi İki Bin Türk Lirası)</span> tutarındaki eğitim ve danışmanlık hizmet bedelini belirtilen ödeme planına uygun olarak Şirket'e eksiksiz ve defaten ödeyeceğini gayrikabili rücu kabul, beyan ve taahhüt eder.
                </div>
              </div>

              <div className="border-b border-slate-800 pb-4">
                <h4 className="font-bold text-white text-base mb-2">4. GİZLİLİK VE TİCARİ İTİBARIN KORUNMASI</h4>
                <p className="text-xs sm:text-sm text-slate-400">
                  Katılımcı, sözleşme süresince ve sözleşmenin sona ermesinden sonra Şirket'in ticari itibarına, marka değerine, çalışanlarına veya diğer katılımcılarına zarar verebilecek, haksız rekabet teşkil edecek veya karalayıcı nitelikte hiçbir beyan, paylaşım veya eylemde bulunmayacağını taahhüt eder.
                </p>
              </div>

              {/* Ağır Hüküm & Tazminat Maddesi (Kırmızı Kalın) */}
              <div className="p-5 rounded-2xl bg-red-950/40 border-2 border-red-600/80 text-red-400 space-y-2 shadow-lg shadow-red-950/50">
                <div className="flex items-center gap-2 text-red-500 font-black text-sm uppercase tracking-wide">
                  <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                  <span>ÖNEMLİ CEZAİ ŞART VE TAZMİNAT HÜKMÜ</span>
                </div>
                <p className="font-black text-red-500 text-sm sm:text-base leading-snug tracking-wide uppercase">
                  KATILIMCI TARAFINDAN SÖZLEŞMEDEN HAKSIZ CAYMA, PROTOKOLÜ TEK TARAFLI FESİH, ŞİRKET İSMİ VE MARKA DEĞERİNİ KARALAMA VEYA GİZLİLİK İHLALİ GERÇEKLEŞTİRİLMESİ DURUMUNDA, KATILIMCI HİÇBİR İHTAR VE İHBARA GEREK KALMAKSIZIN 100.000 TL (YÜZ BİN TÜRK LİRASI) NAKDİ CEZAİ ŞART VE TAZMİNAT ÖDEMEYİ GAYRİKABİLİ RÜCU KABUL, BEYAN VE TAAHHÜT EDER.
                </p>
              </div>

              {/* İmza Alanı Formu */}
              <div className="pt-4 space-y-4">
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                  <h5 className="font-bold text-white text-sm mb-3">Sözleşme Onay ve İmza Beyanı</h5>
                  
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                        Adınız ve Soyadınız *
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Örn: Mehmet Can Demir"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-500"
                      />
                    </div>

                    <div className="text-[11px] text-slate-400">
                      * İsim Soyisim alanını doldurduğunuzda dijital ıslak imzanız geçerli kılınacak ve imza butonu aktifleşecektir.
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer Actions */}
        {!isSigned && (
          <div className="px-6 py-4 border-t border-slate-800 bg-slate-950/80 flex flex-col sm:flex-row items-center justify-between gap-3">
            <button
              type="button"
              onClick={scrollToBottom}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 transition-colors w-full sm:w-auto justify-center"
            >
              <ArrowDown className="w-3.5 h-3.5" />
              <span>Aşağı Kaydır</span>
            </button>

            <button
              type="button"
              onClick={handleSign}
              disabled={name.trim().length < 3}
              className={`w-full sm:w-auto px-8 py-3 rounded-full font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                name.trim().length >= 3
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white shadow-lg shadow-emerald-500/25 scale-100 cursor-pointer active:scale-95'
                  : 'bg-slate-800 text-slate-500 border border-slate-700/50 cursor-not-allowed opacity-60'
              }`}
            >
              <CheckCircle className="w-4 h-4" />
              <span>Sözleşmeyi İmzala</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
