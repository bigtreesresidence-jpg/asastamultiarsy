import React from 'react';
import { SERVICES } from '../data/projects';
import { Home, Building2, GraduationCap, RefreshCw, Check } from 'lucide-react';

const icons = [Home, Building2, GraduationCap, RefreshCw];

export const Services: React.FC = () => {
  return (
    <section id="layanan" className="py-20 bg-slate-50 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-xs font-semibold tracking-wider uppercase text-amber-700 mb-2">
            Spesialisasi Konstruksi CV Asasta Multiarsi
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 tracking-tight text-balance">
            Solusi Menyeluruh untuk Rumah Mewah, Gedung Komersial &amp; Fasilitas Sekolah
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Setiap proyek dikerjakan dengan pendekatan menyeluruh: perancangan arsitektur berkarakter, perhitungan struktur teknik sipil bersertifikasi, serta pengawasan mandor dan tukang ahli di lapangan.
          </p>
        </div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((srv, index) => {
            const Icon = icons[index % icons.length];
            return (
              <div
                key={srv.number}
                className="group relative rounded-xl border border-slate-200 bg-white p-8 hover:border-amber-500/60 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-sm font-bold tracking-widest text-amber-700">
                      {srv.number}.
                    </span>
                    <div className="w-12 h-12 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-amber-700 group-hover:scale-105 group-hover:bg-slate-950 group-hover:border-slate-950 group-hover:text-amber-400 transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-slate-950 group-hover:text-amber-800 transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-xs font-semibold text-amber-700 mt-1 uppercase tracking-wider">
                    {srv.subtitle}
                  </p>

                  <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                    {srv.desc}
                  </p>
                </div>

                {/* Features checklist */}
                <div className="mt-6 pt-6 border-t border-slate-200">
                  <ul className="space-y-2.5">
                    {srv.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs font-medium text-slate-700">
                        <Check className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <a
                      href={`https://wa.me/6285287083443?text=Halo%20CV%20Asasta%20Multiarsi,%20saya%20tertarik%20dengan%20layanan%20${encodeURIComponent(srv.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-xs font-bold text-amber-700 hover:text-slate-950 transition-colors uppercase tracking-wider"
                    >
                      <span>Konsultasikan Kebutuhan Ini</span>
                      <span className="ml-1.5 font-bold">→</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
