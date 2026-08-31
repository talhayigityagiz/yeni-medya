import React from 'react';
import { siteData } from '../data/content';
import { Video, Share2, TrendingUp, Palette, Mic, Code2, Check, ArrowRight } from 'lucide-react';

const iconMap = {
  Video: Video,
  Share2: Share2,
  TrendingUp: TrendingUp,
  Palette: Palette,
  Mic: Mic,
  Code2: Code2
};

export default function Services() {
  return (
    <section id="services" className="py-24 relative overflow-hidden bg-slate-950/60">
      {/* Background Decor */}
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-brand-600/10 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-10 -left-40 w-96 h-96 bg-accent-purple/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-bold uppercase tracking-wider mb-4">
            360° Medya Hizmetleri
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            Markanızı Büyüten <span className="gradient-text">Yaratıcı Çözümler</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Görsel sanatlardan veri odaklı büyüme stratejilerine kadar, dijital çağda ihtiyacınız olan tüm medya departmanını tek çatı altında sunuyoruz.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteData.services.map((service) => {
            const IconComponent = iconMap[service.icon] || Video;
            return (
              <div
                key={service.id}
                className="glass-card rounded-3xl p-8 border border-slate-800/80 flex flex-col justify-between group glass-card-hover relative"
              >
                <div>
                  {/* Top Bar: Icon & Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white shadow-lg shadow-brand-500/20 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <IconComponent className="w-7 h-7" />
                    </div>
                    <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-slate-900 border border-slate-700/80 text-slate-300">
                      {service.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-display font-bold text-xl text-white mb-3 group-hover:text-brand-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <ul className="space-y-2.5 mb-8">
                    {service.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300">
                        <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </div>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Action Link */}
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-xs font-bold text-brand-400 hover:text-brand-300 pt-4 border-t border-slate-800/80 group-hover:translate-x-1 transition-all"
                >
                  <span>Bu Hizmet İçin Teklif Al</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
