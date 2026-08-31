import React, { useState } from 'react';
import { siteData } from '../data/content';
import { Clock, Calendar, ArrowRight, X } from 'lucide-react';

export default function Blog() {
  const [selectedArticle, setSelectedArticle] = useState(null);

  return (
    <section id="blog" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-accent-amber/10 border border-accent-amber/20 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4">
              Medya & Trend Bülteni
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight">
              Dijital Dünyadan <span className="gradient-text">İçgörüler</span>
            </h2>
          </div>
          <p className="text-slate-400 text-sm sm:text-base max-w-md">
            Algoritmalar, video prodüksiyon trendleri ve dijital pazarlama üzerine en güncel analizler.
          </p>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {siteData.blog.map((post) => (
            <article
              key={post.id}
              onClick={() => setSelectedArticle(post)}
              className="glass-card rounded-3xl overflow-hidden border border-slate-800/80 hover:border-brand-500/50 transition-all duration-300 group cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/9] overflow-hidden bg-slate-900 relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-[11px] font-bold text-brand-300 border border-white/10">
                    {post.category}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-slate-400 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-white group-hover:text-brand-300 transition-colors mb-3 leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-2">
                    {post.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-brand-400 group-hover:text-brand-300 group-hover:translate-x-1 transition-all">
                  <span>Yazının Devamını Oku</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>

      {/* Article Detail Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 text-xs text-brand-400 font-semibold mb-3">
              <span>{selectedArticle.category}</span>
              <span>•</span>
              <span>{selectedArticle.readTime}</span>
              <span>•</span>
              <span>{selectedArticle.date}</span>
            </div>

            <h3 className="font-display font-bold text-2xl text-white mb-4">
              {selectedArticle.title}
            </h3>

            <img
              src={selectedArticle.image}
              alt={selectedArticle.title}
              className="w-full aspect-[16/9] object-cover rounded-2xl mb-6"
            />

            <div className="text-slate-300 text-sm sm:text-base leading-relaxed space-y-4">
              <p>{selectedArticle.summary}</p>
              <p>
                Dijital çağda tüketici dikkat süresi 3 saniyenin altına inmiş durumda. Markaların sadece estetik değil, aynı zamanda kanca (hook) odaklı ve hikaye anlatıcılığı yüksek içerikler kurgulaması gerekiyor.
              </p>
              <p>
                Yeni Medya olarak prodüksiyon süreçlerimizin her aşamasında bu algoritma içgörülerini ve veri analizlerini harmanlayarak yüksek dönüşümlü kampanyalara imza atıyoruz.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800 flex justify-end">
              <button
                onClick={() => setSelectedArticle(null)}
                className="px-6 py-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-colors"
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
