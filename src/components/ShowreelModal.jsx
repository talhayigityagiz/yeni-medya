import React from 'react';
import { X, Play } from 'lucide-react';

export default function ShowreelModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl shadow-brand-500/20">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/50">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500"></span>
            <span className="w-3 h-3 rounded-full bg-amber-500"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
            <span className="ml-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Yeni Medya • Showreel 2026</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player Container */}
        <div className="aspect-video w-full bg-slate-950 flex items-center justify-center relative overflow-hidden group">
          <img
            src="https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=1600&q=80"
            alt="Showreel Preview"
            className="absolute inset-0 w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/50" />
          
          <div className="relative text-center p-6 max-w-lg">
            <div className="w-20 h-20 mx-auto rounded-full bg-brand-500/90 text-white flex items-center justify-center shadow-xl shadow-brand-500/50 mb-4 animate-bounce">
              <Play className="w-8 h-8 fill-current ml-1" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Yeni Medya 2026 Showreel Yayında</h3>
            <p className="text-sm text-slate-300">
              Sinematik çekimlerimiz, 3D animasyonlarımız ve viral kampanya serilerimiz tek bir dinamik videoda.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
