import React from 'react';
import { siteData } from '../data/content';
import { Zap, ShieldCheck, Target, Flame, Quote } from 'lucide-react';

const valueIcons = [Zap, ShieldCheck, Target, Flame];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-950/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* About Story & Values Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          {/* Left Text */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-accent-pink/10 border border-accent-pink/20 text-pink-400 text-xs font-bold uppercase tracking-wider mb-4">
              {siteData.about.tag}
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight mb-6">
              {siteData.about.title}
            </h2>
            <p className="text-slate-300 text-base leading-relaxed mb-4">
              {siteData.about.paragraph1}
            </p>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              {siteData.about.paragraph2}
            </p>

            <div className="p-6 rounded-2xl bg-gradient-to-r from-brand-900/40 via-purple-900/30 to-pink-900/40 border border-brand-500/30">
              <div className="font-bold text-white text-base mb-1">
                🚀 Sıfır Sunucu & Tamamen Ücretsiz Dağıtım
              </div>
              <div className="text-xs text-slate-300">
                Netlify CDN ve modern mimari sayesinde siteniz her zaman 100/100 hızla çalışır ve sunucu faturası ödemezsiniz.
              </div>
            </div>
          </div>

          {/* Right: Values 2x2 Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {siteData.about.values.map((val, idx) => {
              const Icon = valueIcons[idx % valueIcons.length];
              return (
                <div
                  key={idx}
                  className="glass-card rounded-2xl p-6 border border-slate-800 hover:border-slate-700 transition-all hover:-translate-y-1"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-500 to-accent-pink flex items-center justify-center text-white mb-4 shadow-md">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white text-base mb-2">{val.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Client Brands Showcase */}
        <div className="mb-24 text-center">
          <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-8">
            Birlikte Büyüdüğümüz Markalar & Partnerler
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
            {siteData.clients.map((client, idx) => (
              <div
                key={idx}
                className="px-6 py-3 rounded-2xl bg-slate-900/60 border border-slate-800/80 text-sm font-bold text-slate-400 hover:text-white hover:border-brand-500/40 hover:bg-slate-900 transition-all cursor-default"
              >
                {client}
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div id="team" className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-bold uppercase tracking-wider mb-4">
              Kreatif Gücümüz
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight mb-3">
              Yeni Medya'nın <span className="gradient-text">Ekibi</span>
            </h2>
            <p className="text-slate-400 text-sm">
              Yönetmenler, kurgucular, sosyal medya stratejistleri ve büyüme uzmanlarından oluşan çekirdek kadromuz.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteData.team.map((member, idx) => (
              <div
                key={idx}
                className="glass-card rounded-3xl overflow-hidden border border-slate-800/80 group hover:border-brand-500/40 transition-all"
              >
                <div className="aspect-[4/5] overflow-hidden bg-slate-900 relative">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-90" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-white text-base leading-tight">{member.name}</h4>
                      <p className="text-xs text-brand-300 font-medium">{member.role}</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-slate-950/60">
                  <p className="text-xs text-slate-400 line-clamp-2 mb-3">{member.bio}</p>
                  <div className="flex items-center gap-2">
                    <a
                      href={member.social.linkedin}
                      className="p-1.5 rounded-lg bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                      aria-label="LinkedIn"
                    >
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.25c-.9 0-1.63.73-1.63 1.63 0 .9.73 1.63 1.63 1.63.9 0 1.63-.73 1.63-1.63 0-.9-.73-1.63-1.63-1.63Z" />
                      </svg>
                    </a>
                    <a
                      href={member.social.instagram}
                      className="p-1.5 rounded-lg bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                      aria-label="Instagram"
                    >
                      <svg className="w-3.5 h-3.5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
              Müşterilerimiz Bizim İçin <span className="gradient-text">Ne Diyor?</span>
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {siteData.testimonials.map((t, idx) => (
              <div
                key={idx}
                className="glass-card rounded-3xl p-6 border border-slate-800/80 relative flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-8 h-8 text-brand-500/40 mb-4" />
                  <p className="text-sm text-slate-300 leading-relaxed mb-6 italic">
                    "{t.quote}"
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-800/60">
                  <img
                    src={t.avatar}
                    alt={t.author}
                    className="w-10 h-10 rounded-full object-cover border border-slate-700"
                  />
                  <div>
                    <h5 className="font-bold text-white text-xs">{t.author}</h5>
                    <p className="text-[11px] text-slate-400">{t.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
