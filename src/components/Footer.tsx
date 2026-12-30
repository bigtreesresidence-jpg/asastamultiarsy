import React from 'react';
import { Phone, MapPin, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-12 text-slate-600 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200">
          
          {/* Brand & Identity Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg overflow-hidden border border-amber-600/30 bg-slate-950 p-0.5 shrink-0">
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-10-27_at_09.00.25_5e7ac2a3.jpeg"
                  alt="CV Asasta Multiarsi"
                  className="w-full h-full object-cover rounded"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="text-base font-bold text-slate-950 tracking-tight uppercase block">
                  CV ASASTA MULTIARSI
                </span>
                <span className="text-[11px] text-amber-700 font-semibold tracking-wider uppercase block">
                  Jasa Konstruksi &amp; Arsitektur Bangunan
                </span>
              </div>
            </div>

            <p className="text-slate-600 leading-relaxed max-w-sm text-xs">
              Perusahaan kontraktor sipil dan biro arsitektur profesional yang berdedikasi membangun rumah tinggal mewah, gedung komersial perkantoran, dan fasilitas sekolah bergaransi resmi di Bandung dan Jawa Barat.
            </p>

            <div className="flex items-center gap-2 text-slate-700 font-medium pt-1">
              <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0" />
              <span>Legalitas Perusahaan Terdaftar &amp; Berbadan Hukum</span>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-950">
              Navigasi Halaman
            </h4>
            <ul className="space-y-2 text-slate-600">
              <li>
                <a href="#layanan" className="hover:text-amber-700 transition-colors">
                  Layanan Konstruksi &amp; Renovasi
                </a>
              </li>
              <li>
                <a href="#portofolio" className="hover:text-amber-700 transition-colors">
                  Galeri Proyek Rumah, Gedung, Sekolah
                </a>
              </li>
              <li>
                <a href="#kalkulator" className="hover:text-amber-700 transition-colors">
                  Kalkulator Estimasi Biaya RAB
                </a>
              </li>
              <li>
                <a href="#alur-kerja" className="hover:text-amber-700 transition-colors">
                  Tahapan &amp; Standar Kerja
                </a>
              </li>
              <li>
                <a href="#lokasi-kantor" className="hover:text-amber-700 transition-colors">
                  Lokasi Kantor Operasional
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Direct Column */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-950">
              Hubungi Kontak Person
            </h4>
            
            <div className="space-y-2.5">
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[11px] text-slate-500 block">WhatsApp / Telepon:</span>
                  <a
                    href="https://wa.me/6285287083443"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-slate-950 hover:text-amber-700 transition-colors"
                  >
                    0852-8708-3443
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[11px] text-slate-500 block">Kantor:</span>
                  <a
                    href="https://www.google.com/maps/place/Asasta+Multiarsi/@-6.9705804,107.7580702,17z/data=!3m1!4b1!4m6!3m5!1s0x2e68c3006435c017:0x98351f6c5c7e614c!8m2!3d-6.9705857!4d107.7606451!16s%2Fg%2F11zfk1fycr?entry=ttu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-700 hover:text-amber-700 transition-colors leading-relaxed block"
                  >
                    Asasta Multiarsi, Rancaekek, Kab. Bandung, Jawa Barat
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="https://wa.me/6285287083443?text=Halo%20CV%20Asasta%20Multiarsi,%20saya%20ingin%20konsultasi%20proyek."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-white bg-slate-950 hover:bg-amber-700 rounded transition-all"
              >
                <span>Chat via WhatsApp</span>
              </a>
            </div>
          </div>

        </div>

        {/* Quiet Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} CV Asasta Multiarsi. Seluruh Hak Cipta Dilindungi Undang-Undang.
          </div>
          <div className="flex items-center gap-4">
            <span>Kontraktor Pembangunan Rumah</span>
            <span aria-hidden="true">·</span>
            <span>Konstruksi Gedung</span>
            <span aria-hidden="true">·</span>
            <span>Fasilitas Sekolah</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
