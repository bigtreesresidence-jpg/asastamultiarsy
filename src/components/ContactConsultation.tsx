import React, { useState } from 'react';
import { MessageCircle, CheckCircle2, Phone, Calendar, ArrowRight } from 'lucide-react';

export const ContactConsultation: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    projectType: 'Rumah Tinggal Mewah',
    location: '',
    area: '',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;

    setSubmitted(true);
  };

  const constructWaUrl = () => {
    const text = `Halo CV Asasta Multiarsi, saya ingin konsultasi rencana pembangunan proyek:
- Nama: ${formData.name}
- No. WhatsApp: ${formData.phone}
- Jenis Proyek: ${formData.projectType}
- Lokasi: ${formData.location || 'Belum diisi'}
- Perkiraan Luas Bangunan: ${formData.area ? `${formData.area} m²` : 'Belum ditentukan'}
- Catatan / Kebutuhan: ${formData.notes || 'Ingin konsultasi awal dan survei'}

Mohon informasi jadwal dan panduan selanjutnya. Terima kasih.`;

    return `https://wa.me/6285287083443?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="kontak" className="py-20 bg-white border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left info column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="text-xs font-semibold tracking-wider uppercase text-amber-700">
              Konsultasi &amp; Survei Lokasi
            </div>
            
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 tracking-tight">
              Siap Mewujudkan Bangunan Impian Anda?
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Diskusikan rencana pembangunan rumah, gedung, atau sekolah Anda bersama tim arsitek dan insinyur sipil CV Asasta Multiarsi. Kami siap melakukan survei lokasi dan menghitungkan estimasi RAB terperinci.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="w-10 h-10 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold">Hotline WhatsApp Langsung</p>
                  <a 
                    href="https://wa.me/6285287083443" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-base font-bold text-amber-700 hover:text-slate-950 transition-colors"
                  >
                    0852-8708-3443
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="w-10 h-10 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold">Survei Lapangan Gratis</p>
                  <p className="text-xs font-medium text-slate-800">Wilayah Bandung Raya &amp; Sekitarnya</p>
                </div>
              </div>
            </div>

            <div className="text-xs text-slate-600 pt-2">
              <span className="font-bold text-slate-900">CV Asasta Multiarsi</span> menjamin kerahasiaan data dan kenyamanan konsultasi setiap calon klien.
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-lg">
            {submitted ? (
              <div className="text-center py-10 space-y-5">
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-slate-950">
                  Permintaan Konsultasi Diterima!
                </h3>
                
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Terima kasih <span className="text-amber-700 font-bold">{formData.name}</span>. Data proyek Anda telah tersimpan. Klik tombol di bawah untuk langsung terhubung ke WhatsApp resmi CV Asasta Multiarsi.
                </p>

                <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                  <a
                    href={constructWaUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-slate-950 hover:bg-amber-700 rounded-md transition-all shadow-md"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Lanjutkan ke WhatsApp (085287083443)</span>
                  </a>
                  
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        phone: '',
                        projectType: 'Rumah Tinggal Mewah',
                        location: '',
                        area: '',
                        notes: ''
                      });
                    }}
                    className="px-5 py-3 text-xs font-semibold text-slate-700 bg-white hover:text-slate-950 rounded-md border border-slate-300 hover:bg-slate-100 transition-all"
                  >
                    Kirim Form Baru
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-lg font-bold text-slate-950 mb-2">
                  Formulir Permintaan Konsultasi &amp; Survei
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Nama Lengkap Anda *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Bpk. Hendra Wijaya"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Nomor WhatsApp / HP *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="Contoh: 081234567890"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Rencana Proyek
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600"
                    >
                      <option value="Rumah Tinggal Mewah">Pembangunan Rumah Tinggal Mewah</option>
                      <option value="Gedung & Komersial">Konstruksi Gedung &amp; Perkantoran</option>
                      <option value="Gedung Sekolah & Edukasi">Pembangunan Gedung Sekolah &amp; Kampus</option>
                      <option value="Renovasi Total">Renovasi Bangunan &amp; Tambah Lantai</option>
                      <option value="Jasa Desain Arsitektur & RAB">Perancangan Gambar Kerja &amp; RAB Saja</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Perkiraan Luas Bangunan (m²)
                    </label>
                    <input
                      type="number"
                      placeholder="Contoh: 250"
                      value={formData.area}
                      onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Lokasi Rencana Proyek
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Dago Atas, Bandung / Rancaekek / Cimahi"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Catatan Khusus / Deskripsi Rencana
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tuliskan kebutuhan ruang, preferensi gaya arsitektur, atau target waktu mulai pembangunan..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-slate-950 hover:bg-amber-700 rounded-lg shadow-md transition-all active:scale-[0.98]"
                >
                  <span>Kirim Data &amp; Jadwalkan Konsultasi</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
