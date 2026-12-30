import React, { useState } from 'react';
import { Phone, Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-20">
          
          {/* Zone 1: Brand Wordmark & Official Emblem */}
          <a href="#" className="flex items-center gap-3 shrink-0 group">
            <div className="w-11 h-11 rounded-lg overflow-hidden border border-amber-600/30 bg-slate-950 shadow-sm flex items-center justify-center p-0.5 group-hover:border-amber-600 transition-colors">
              <img 
                src="/assets/aistudio/WhatsApp_Image_2026-10-27_at_09.00.25_5e7ac2a3.jpeg" 
                alt="Logo CV Asasta Multiarsi" 
                className="w-full h-full object-cover rounded"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-slate-950 group-hover:text-amber-700 transition-colors whitespace-nowrap">
                ASASTA MULTIARSI
              </span>
              <span className="text-[11px] font-semibold tracking-widest text-slate-500 uppercase">
                Jasa Konstruksi &amp; Arsitektur
              </span>
            </div>
          </a>

          {/* Zone 2: 4-5 Clean Single-Line Text Nav Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#layanan" className="hover:text-amber-700 transition-colors whitespace-nowrap shrink-0">
              Layanan
            </a>
            <a href="#portofolio" className="hover:text-amber-700 transition-colors whitespace-nowrap shrink-0">
              Galeri Proyek
            </a>
            <a href="#kalkulator" className="hover:text-amber-700 transition-colors whitespace-nowrap shrink-0">
              Estimasi Biaya
            </a>
            <a href="#alur-kerja" className="hover:text-amber-700 transition-colors whitespace-nowrap shrink-0">
              Tahapan Kerja
            </a>
            <a href="#lokasi-kantor" className="hover:text-amber-700 transition-colors whitespace-nowrap shrink-0">
              Lokasi Kantor
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <a
              href="https://wa.me/6285287083443?text=Halo%20CV%20Asasta%20Multiarsi,%20saya%20ingin%20konsultasi%20mengenai%20rencana%20pembangunan%20proyek%20konstruksi/arsitektur."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-slate-950 hover:bg-amber-700 rounded-md shadow-sm transition-all whitespace-nowrap shrink-0 active:scale-95"
            >
              <Phone className="w-3.5 h-3.5 fill-current" />
              <span>0852-8708-3443</span>
            </a>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-slate-950 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-600"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <nav className="flex flex-col space-y-2 text-sm font-medium text-slate-700">
            <a 
              href="#layanan" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md hover:bg-slate-50 hover:text-amber-700"
            >
              Layanan Konstruksi
            </a>
            <a 
              href="#portofolio" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md hover:bg-slate-50 hover:text-amber-700"
            >
              Galeri Proyek Unggulan
            </a>
            <a 
              href="#kalkulator" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md hover:bg-slate-50 hover:text-amber-700"
            >
              Estimasi Biaya RAB
            </a>
            <a 
              href="#alur-kerja" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md hover:bg-slate-50 hover:text-amber-700"
            >
              Tahapan &amp; Alur Kerja
            </a>
            <a 
              href="#lokasi-kantor" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md hover:bg-slate-50 hover:text-amber-700"
            >
              Lokasi Kantor &amp; Kontak
            </a>
          </nav>
          <div className="pt-2">
            <a
              href="https://wa.me/6285287083443?text=Halo%20CV%20Asasta%20Multiarsi,%20saya%20ingin%20konsultasi%20proyek."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 text-xs font-semibold uppercase tracking-wider text-white bg-slate-950 rounded-md hover:bg-amber-700 transition-colors"
            >
              <Phone className="w-4 h-4 fill-current" />
              <span>Hubungi WhatsApp: 0852-8708-3443</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
