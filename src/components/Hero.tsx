import React from 'react';
import { ArrowUpRight, MessageCircle, ShieldCheck, CheckCircle2, Clock } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-white pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-slate-200">
      {/* Background Architectural Blueprint Subtle Grid Lines */}
      <div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#0f172a 1px, transparent 1px), linear-gradient(90deg, #0f172a 1px, transparent 1px)`,
          backgroundSize: '48px 48px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Value Proposition & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Editorial Kicker without decorative pulsing dots */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider uppercase text-amber-700">
              <span>CV ASASTA MULTIARSI</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-slate-700">KONTRAKTOR &amp; ARSITEKTUR</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-slate-500">BANDUNG &amp; JAWA BARAT</span>
            </div>

            {/* Main Headline with text-wrap: balance */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-950 leading-[1.15] text-balance">
              Konstruksi Presisi untuk <span className="text-amber-700">Rumah Tinggal, Gedung</span> &amp; <span className="text-slate-800">Sekolah</span>
            </h1>

            {/* Body Copy */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed font-normal">
              CV Asasta Multiarsi menghadirkan jasa konstruksi terpadu dengan standar teknis sipil tinggi, arsitektur modern yang memikat, transparansi anggaran RAB, dan jaminan masa pemeliharaan bergaransi resmi.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href="https://wa.me/6285287083443?text=Halo%20CV%20Asasta%20Multiarsi,%20saya%20ingin%20konsultasi%20mengenai%20rencana%20pembangunan%20rumah/gedung/sekolah."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-slate-950 hover:bg-amber-700 rounded-md shadow-md shadow-slate-900/10 transition-all active:scale-[0.98] whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Konsultasi Proyek (085287083443)</span>
              </a>

              <a
                href="#portofolio"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-800 bg-white border border-slate-300 rounded-md hover:bg-slate-50 hover:border-slate-400 hover:text-slate-950 transition-all whitespace-nowrap"
              >
                <span>Eksplorasi Proyek Unggulan</span>
                <ArrowUpRight className="w-4 h-4 text-slate-500" />
              </a>
            </div>

            {/* Quick Trust Checks */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-slate-200 text-xs font-medium text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0" />
                <span>Legalitas CV Resmi</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0" />
                <span>Garansi Retensi Struktur</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-700 shrink-0" />
                <span>Target Tepat Waktu</span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Asset with Architectural Scrim & Frame */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-xl group">
              <img
                src="/src/assets/images/hero_architecture_construction_1793066835151.jpg"
                alt="Tim Insinyur & Arsitek CV Asasta Multiarsi mengawasi proyek konstruksi"
                className="w-full h-[360px] sm:h-[420px] lg:h-[460px] object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              
              {/* Bottom Scrim with Company Info Tag */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent pointer-events-none" />
              
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-lg bg-white/95 backdrop-blur-md border border-slate-200 shadow-md">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img 
                      src="/assets/aistudio/WhatsApp_Image_2026-10-27_at_09.00.25_5e7ac2a3.jpeg" 
                      alt="CV Asasta Multiarsi" 
                      className="w-10 h-10 rounded border border-amber-600/30 object-cover shrink-0 bg-slate-950"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <p className="text-xs font-bold text-slate-950 uppercase tracking-wide">CV ASASTA MULTIARSI</p>
                      <p className="text-[11px] text-slate-600">Tim Sipil &amp; Arsitektur Profesional Lapangan</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[10px] uppercase tracking-wider text-amber-700 font-bold block">Dedikasi Mutu</span>
                    <span className="text-xs font-semibold text-slate-900">SNI &amp; K3</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Full-width 4-Column Proof & Metrics Strip below hero split */}
        <div className="mt-14 pt-8 border-t border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight tabular-nums">
              100%
            </div>
            <div className="text-xs font-medium text-slate-600 mt-1">
              Komitmen Kualitas &amp; Spesifikasi Sesuai SPK
            </div>
          </div>

          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-amber-700 tracking-tight tabular-nums">
              3 Bidang Utama
            </div>
            <div className="text-xs font-medium text-slate-600 mt-1">
              Rumah Tinggal, Gedung Bisnis &amp; Sekolah
            </div>
          </div>

          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight tabular-nums">
              12 Bulan
            </div>
            <div className="text-xs font-medium text-slate-600 mt-1">
              Masa Garansi Retensi Pemeliharaan Struktur
            </div>
          </div>

          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-amber-700 tracking-tight tabular-nums">
              Transparan
            </div>
            <div className="text-xs font-medium text-slate-600 mt-1">
              RAB Detail per Item Pekerjaan Tanpa Biaya Tersembunyi
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
