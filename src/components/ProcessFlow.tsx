import React from 'react';
import { WORKFLOW_STEPS } from '../data/projects';

export const ProcessFlow: React.FC = () => {
  return (
    <section id="alur-kerja" className="py-20 bg-white border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-xs font-semibold tracking-wider uppercase text-amber-700 mb-2">
            Metode Manajemen Proyek Profesional
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 tracking-tight">
            6 Tahapan Konstruksi Transparan &amp; Tepat Sasaran
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Setiap pembangunan dilaksanakan dengan tahapan terukur untuk menjamin kepastian budget, ketepatan waktu kurva S, dan kualitas hasil akhir yang memuaskan.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WORKFLOW_STEPS.map((step) => (
            <div
              key={step.step}
              className="relative p-6 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-amber-500/60 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="text-2xl font-black text-amber-700 mb-3 tracking-tight font-mono">
                  {step.step}.
                </div>
                <h3 className="text-base font-bold text-slate-950 mb-2">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200 text-[11px] font-semibold text-slate-500 flex items-center justify-between">
                <span>CV ASASTA MULTIARSI</span>
                <span className="text-amber-700">FASE {step.step}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
