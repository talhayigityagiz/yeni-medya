import React, { useState } from 'react';
import { siteData } from '../data/content';
import { Play, Sparkles, ArrowRight, CheckCircle2, TrendingUp, Award, Users } from 'lucide-react';
import ShowreelModal from './ShowreelModal';

export default function Hero() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden">
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[450px] bg-gradient-to-tr from-brand-600/25 via-accent-purple/20 to-accent-pink/20 blur-[130px] rounded-full pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute top-1/3 left-10 w-72 h-72 bg-brand-500/15 blur-[100px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent-pink/15 blur-[120px] rounded-full pointer-events-none -z-10" />

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none -z-10"
        style={{
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 border border-slate-700/60 backdrop-blur-md mb-8 shadow-xl shadow-brand-500/5 hover:border-brand-500/50 transition-colors">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-semibold tracking-wide text-slate-300">
              {siteData.hero.badge}
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-[1.1] mb-6">
            {siteData.hero.titleStart}{' '}
            <span className="gradient-text drop-shadow-sm">
              {siteData.hero.titleHighlight}
            </span>{' '}
            {siteData.hero.titleEnd}
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-slate-300/90 max-w-2xl mx-auto leading-relaxed mb-10 font-normal">
            {siteData.hero.subtitle}
          </p>

          {/* CTA Button Group */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 mb-16">
            <a
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 rounded-full font-bold text-base bg-gradient-to-r from-brand-600 via-accent-purple to-accent-pink text-white shadow-xl shadow-brand-500/25 hover:shadow-brand-500/40 hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 group"
            >
              <span>{siteData.hero.ctaPrimary}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>

            <button
              onClick={() => setModalOpen(true)}
              className="w-full sm:w-auto px-7 py-4 rounded-full font-bold text-base bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700/80 hover:border-slate-600 transition-all duration-200 flex items-center justify-center gap-3 group shadow-lg"
            >
              <div className="w-8 h-8 rounded-full bg-brand-500/20 text-brand-400 flex items-center justify-center group-hover:scale-110 group-hover:bg-brand-500 group-hover:text-white transition-all">
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </div>
              <span>{siteData.hero.ctaSecondary}</span>
            </button>
          </div>

          {/* Key Trust Signals */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm font-medium text-slate-400 mb-16">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Sıfır Sunucu Maliyeti</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-400" />
              <span>4K / 6K Sinematik Kalite</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-accent-pink" />
              <span>Viral Büyüme Stratejileri</span>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {siteData.hero.stats.map((stat, idx) => (
            <div
              key={idx}
              className="glass-card rounded-2xl p-6 text-center border border-slate-800/80 relative overflow-hidden group hover:border-brand-500/40 transition-colors"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brand-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="font-display font-black text-3xl sm:text-4xl text-white mb-1.5 gradient-text">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Showreel Video Modal */}
      <ShowreelModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
