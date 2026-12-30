import React from 'react';
import { MapPin, Navigation, Phone, Clock, ExternalLink } from 'lucide-react';

export const OfficeLocation: React.FC = () => {
  const gmapsUrl = "https://www.google.com/maps/place/Asasta+Multiarsi/@-6.9705804,107.7580702,17z/data=!3m1!4b1!4m6!3m5!1s0x2e68c3006435c017:0x98351f6c5c7e614c!8m2!3d-6.9705857!4d107.7606451!16s%2Fg%2F11zfk1fycr?entry=ttu";

  return (
    <section id="lokasi-kantor" className="py-20 bg-slate-50 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-semibold tracking-wider uppercase text-amber-700 mb-2">
            Kunjungi Kantor Kami
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 tracking-tight">
            Titik Lokasi Kantor CV Asasta Multiarsi
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Kami menyambut Anda untuk berkonsultasi langsung di kantor operasional kami, mendiskusikan denah gambar kerja arsitektur, dan memverifikasi contoh material proyek.
          </p>
        </div>

        {/* Location Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Information & Contact Card */}
          <div className="lg:col-span-5 bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-sm flex flex-col justify-between space-y-6">
            
            <div className="space-y-6">
              {/* Brand Header */}
              <div className="flex items-center gap-3 pb-6 border-b border-slate-200">
                <div className="w-12 h-12 rounded-lg overflow-hidden border border-amber-600/30 bg-slate-950 p-0.5 shrink-0">
                  <img
                    src="/assets/aistudio/WhatsApp_Image_2026-10-27_at_09.00.25_5e7ac2a3.jpeg"
                    alt="CV Asasta Multiarsi"
                    className="w-full h-full object-cover rounded"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-950 uppercase tracking-tight">
                    CV ASASTA MULTIARSI
                  </h3>
                  <p className="text-xs font-semibold text-amber-700">Kantor Jasa Konstruksi &amp; Arsitektur</p>
                </div>
              </div>

              {/* Address item */}
              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Alamat Kantor
                  </h4>
                  <p className="text-sm font-medium text-slate-800 mt-1 leading-snug">
                    Asasta Multiarsi, Rancaekek, Kab. Bandung, Jawa Barat (Koordinat: -6.9705857, 107.7606451)
                  </p>
                </div>
              </div>

              {/* Phone / Contact Person */}
              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 shrink-0 mt-0.5">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Kontak WhatsApp / Telepon
                  </h4>
                  <a
                    href="https://wa.me/6285287083443"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-bold text-amber-700 hover:text-slate-950 transition-colors mt-0.5 inline-block"
                  >
                    0852-8708-3443
                  </a>
                  <p className="text-[11px] text-slate-500">
                    Fast response untuk survei lapangan dan penjadwalan meeting
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Jam Operasional Kantor
                  </h4>
                  <p className="text-xs font-medium text-slate-800 mt-1">
                    Senin - Sabtu: 08:00 - 17:00 WIB
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Minggu / Hari Libur: Melalui Janji Temu Terlebih Dahulu
                  </p>
                </div>
              </div>

              {/* Service Areas */}
              <div className="pt-4 border-t border-slate-200 text-xs text-slate-600">
                <span className="font-bold text-slate-900 block mb-1">Cakupan Wilayah Proyek:</span>
                Bandung Raya (Kota &amp; Kab), Sumedang, Cimahi, Garut, Jabodetabek &amp; Seluruh Wilayah Jawa Barat.
              </div>
            </div>

            {/* Direct Directions Action */}
            <div className="pt-2">
              <a
                href={gmapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-slate-950 hover:bg-amber-700 rounded-md transition-all shadow-md"
              >
                <Navigation className="w-4 h-4 fill-white" />
                <span>Petunjuk Arah Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 ml-1" />
              </a>
            </div>

          </div>

          {/* Interactive Google Map Embed Frame */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 relative shadow-md min-h-[380px] sm:min-h-[460px]">
            <iframe
              title="Peta Lokasi Kantor CV Asasta Multiarsi"
              src="https://maps.google.com/maps?q=-6.9705857,107.7606451&hl=id&z=16&output=embed"
              className="w-full h-full min-h-[380px] sm:min-h-[460px] border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
            
            {/* Overlay Navigation Badge */}
            <div className="absolute top-4 right-4 z-10">
              <a
                href={gmapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-950 bg-white/95 backdrop-blur-md border border-slate-200 rounded-lg shadow-md hover:bg-white transition-all"
              >
                <MapPin className="w-3.5 h-3.5 text-red-600 fill-red-600" />
                <span className="font-semibold">Asasta Multiarsi di Google Maps</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
