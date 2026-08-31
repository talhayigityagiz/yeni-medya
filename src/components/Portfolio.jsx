import React, { useState } from 'react';
import { siteData } from '../data/content';
import { ExternalLink, Sparkles, X, ArrowUpRight } from 'lucide-react';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('Tümü');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = activeCategory === 'Tümü'
    ? siteData.portfolio
    : siteData.portfolio.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand-600/10 blur-[150px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-accent-purple/10 border border-accent-purple/20 text-purple-400 text-xs font-bold uppercase tracking-wider mb-4">
              Öne Çıkan Çalışmalar
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight">
              Gurur Duyduğumuz <span className="gradient-text">İşlerimiz</span>
            </h2>
          </div>
          <p className="text-slate-400 text-sm sm:text-base max-w-md">
            Milyonlara ulaşan video prodüksiyonları, viral sosyal medya kampanyaları ve ödüllü marka kimlikleri.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-12">
          {siteData.portfolioCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-brand-600 to-accent-pink text-white shadow-lg shadow-brand-500/25 scale-105'
                  : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-800'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800/80 hover:border-brand-500/50 transition-all duration-300 hover:-translate-y-1.5 cursor-pointer shadow-xl"
            >
              {/* Image Container with Overlay */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                
                {/* Metric Badge */}
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/10 text-xs font-bold text-emerald-400 flex items-center gap-1 shadow-lg">
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  <span>{project.metric}</span>
                </div>

                {/* Category Pill */}
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-brand-600/80 backdrop-blur-md text-[11px] font-semibold text-white">
                  {project.category}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6">
                <div className="text-xs font-semibold text-brand-400 mb-1.5 uppercase tracking-wider">
                  {project.client}
                </div>
                <h3 className="font-display font-bold text-xl text-white mb-3 group-hover:text-brand-300 transition-colors flex items-center justify-between">
                  <span>{project.title}</span>
                  <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-brand-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </h3>
                <p className="text-sm text-slate-400 line-clamp-2 mb-4">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-md bg-slate-800/80 text-[11px] font-medium text-slate-300 border border-slate-700/50"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
            {/* Modal Header Image */}
            <div className="relative aspect-video w-full">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/80 text-white hover:bg-slate-800 transition-colors border border-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 -mt-6 relative bg-slate-900 rounded-t-3xl">
              <div className="flex items-center justify-between gap-4 mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-400">
                  {selectedProject.client} • {selectedProject.category}
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                  {selectedProject.metric}
                </span>
              </div>
              <h3 className="font-display font-bold text-2xl text-white mb-4">
                {selectedProject.title}
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                {selectedProject.description}
              </p>
              
              <div className="flex items-center justify-between pt-6 border-t border-slate-800">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((t, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-lg bg-slate-800 text-xs text-slate-300">
                      #{t}
                    </span>
                  ))}
                </div>
                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 rounded-full text-xs font-bold bg-gradient-to-r from-brand-600 to-accent-pink text-white hover:scale-105 transition-all"
                >
                  Benzer Proje Başlat
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
