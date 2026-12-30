import React, { useState, useId } from 'react';
import { Calculator, MessageCircle, Info } from 'lucide-react';

type BuildingType = 'rumah' | 'gedung' | 'sekolah';
type QualityGrade = 'standard' | 'premium' | 'exclusive';

const RATES: Record<BuildingType, Record<QualityGrade, { pricePerM2: number; name: string; specs: string }>> = {
  rumah: {
    standard: {
      pricePerM2: 3800000,
      name: 'Standar Berkualitas',
      specs: 'Pondasi footplat bertulang, bata ringan/merah plester aci, lantai granit 60x60, genteng beton/metal, cat Dulux/Catylac.'
    },
    premium: {
      pricePerM2: 5200000,
      name: 'Premium Mewah',
      specs: 'Struktur K-300 tahan gempa, fasad batu alam & aksen kayu, granit tile 80x80 / vinyl mewah, sanitasi Toto, plafon drop ceiling.'
    },
    exclusive: {
      pricePerM2: 7500000,
      name: 'Eksklusif Arsitektural',
      specs: 'Material impor / marmer lokal, smart home lighting, curtain glass temper, private pool preparation, garansi ekstra 18 bulan.'
    }
  },
  gedung: {
    standard: {
      pricePerM2: 4200000,
      name: 'Komersial Standar',
      specs: 'Rangka beton K-300, dinding bata ringan kedap suara, lantai homogenous tile 60x60, instalasi kelistrikan 3 phase standar.'
    },
    premium: {
      pricePerM2: 5800000,
      name: 'Modern Corporate Office',
      specs: 'Struktur komposit baja/beton K-350, fasad ACP Seven & kaca stopsol, ducting AC siap pakai, sistem alarm & hydrant.'
    },
    exclusive: {
      pricePerM2: 8200000,
      name: 'High-Spec Commercial Hub',
      specs: 'Full curtain wall double glass, shaft lift penumpang, genset otomatis ATS, waterproofing membrane bakar, lobi marmer.'
    }
  },
  sekolah: {
    standard: {
      pricePerM2: 3600000,
      name: 'Fasilitas Edukasi Standar',
      specs: 'Ruang kelas ventilasi alami, dinding bata plester aci tebal, lantai anti-slip, atap insulasi peredam panas & suara hujan.'
    },
    premium: {
      pricePerM2: 4800000,
      name: 'Kampus Modern Terpadu',
      specs: 'Struktur bertingkat ramah gempa, koridor selasar beratap, instalasi jaringan lab komputer, toilet sanitasi higienis anak.'
    },
    exclusive: {
      pricePerM2: 6500000,
      name: 'Institusi Edukasi Unggulan',
      specs: 'Aula auditorium terpadu, akustik ruang kedap suara, fasad bata terakota ekspos estetis, plaza terbuka ramah hijau.'
    }
  }
};

export const CostEstimator: React.FC = () => {
  const [buildingType, setBuildingType] = useState<BuildingType>('rumah');
  const [qualityGrade, setQualityGrade] = useState<QualityGrade>('premium');
  const [floors, setFloors] = useState<number>(2);
  const [area, setArea] = useState<number>(200);

  const selectedTier = RATES[buildingType][qualityGrade];
  
  // Floor factor slight adjustment for higher floors due to scaffolding & structural requirements
  const floorMultiplier = floors === 1 ? 1.0 : floors === 2 ? 1.05 : floors === 3 ? 1.12 : 1.2;
  const estimatedCost = Math.round(area * selectedTier.pricePerM2 * floorMultiplier);

  // Duration approximation (months)
  const estimatedMonths = Math.max(3, Math.round((area / 55) * (floors >= 2 ? 1.2 : 1)));

  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(num);
  };

  const getTypeName = (t: BuildingType) => {
    if (t === 'rumah') return 'Rumah Tinggal';
    if (t === 'gedung') return 'Gedung & Komersial';
    return 'Gedung Sekolah & Edukasi';
  };

  const waMessage = `Halo CV Asasta Multiarsi, saya ingin konsultasi pembangunan proyek berdasarkan kalkulator estimasi website:
- Tipe Bangunan: ${getTypeName(buildingType)}
- Paket: ${selectedTier.name}
- Jumlah Lantai: ${floors} Lantai
- Luas Bangunan: ${area} m²
- Estimasi Biaya RAB Sementara: ${formatRupiah(estimatedCost)}
- Estimasi Waktu: Sekitar ${estimatedMonths} Bulan

Mohon info survei lokasi dan penyusunan RAB detailnya. Terima kasih.`;

  const waUrl = `https://wa.me/6285287083443?text=${encodeURIComponent(waMessage)}`;

  const areaInputId = useId();

  return (
    <section id="kalkulator" className="py-20 bg-slate-50 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-semibold tracking-wider uppercase text-amber-700 mb-2">
            Simulasi Anggaran Transparan
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 tracking-tight">
            Kalkulator Estimasi Biaya Konstruksi (RAB)
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Dapatkan perkiraan awal biaya pembangunan rumah tinggal, gedung kantor, atau fasilitas sekolah Anda secara akurat sesuai tipe material dan luas rencana.
          </p>
        </div>

        {/* Calculator Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column */}
          <div className="lg:col-span-7 space-y-6 bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-sm">
            
            {/* Step 1: Building Type */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-800 mb-2.5">
                1. Pilih Kategori Bangunan
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: 'rumah', label: 'Rumah Tinggal' },
                  { id: 'gedung', label: 'Gedung Kantor' },
                  { id: 'sekolah', label: 'Gedung Sekolah' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setBuildingType(item.id as BuildingType)}
                    className={`py-2.5 px-3 rounded-lg text-xs font-semibold transition-all text-center ${
                      buildingType === item.id
                        ? 'bg-slate-950 text-white shadow-sm'
                        : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100 hover:text-slate-950'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Quality Tier */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-800 mb-2.5">
                2. Pilih Kelas Spesifikasi &amp; Material
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'standard', title: 'Standar', price: 'Mulai 3,6 - 4,2 jt/m²' },
                  { id: 'premium', title: 'Premium Mewah', price: 'Mulai 4,8 - 5,8 jt/m²' },
                  { id: 'exclusive', title: 'Eksklusif Arsitek', price: 'Mulai 6,5 - 8,2 jt/m²' },
                ].map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setQualityGrade(tier.id as QualityGrade)}
                    className={`p-3 rounded-lg text-left transition-all border ${
                      qualityGrade === tier.id
                        ? 'bg-amber-50 border-amber-600 text-slate-950 shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <div className="font-bold text-xs text-slate-950">{tier.title}</div>
                    <div className="text-[11px] font-medium text-amber-700 mt-0.5">{tier.price}</div>
                  </button>
                ))}
              </div>
              <p className="mt-2.5 text-xs text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-200 leading-relaxed">
                <span className="text-amber-700 font-bold">{selectedTier.name}: </span>
                {selectedTier.specs}
              </p>
            </div>

            {/* Step 3: Floors and Area */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">
                  3. Jumlah Lantai
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4].map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFloors(f)}
                      className={`py-2 rounded-lg text-xs font-bold transition-all ${
                        floors === f
                          ? 'bg-slate-950 text-white'
                          : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100 hover:text-slate-950'
                      }`}
                    >
                      {f} Lantai
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor={areaInputId} className="text-xs font-bold uppercase tracking-wider text-slate-800">
                    4. Luas Bangunan
                  </label>
                  <span className="text-xs font-bold text-amber-700 tabular-nums">
                    {area} m²
                  </span>
                </div>
                <input
                  id={areaInputId}
                  type="range"
                  min="50"
                  max="2500"
                  step="10"
                  value={area}
                  onChange={(e) => setArea(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
                />
                <div className="flex justify-between text-[10px] font-medium text-slate-500 mt-1 tabular-nums">
                  <span>50 m²</span>
                  <span>1.000 m²</span>
                  <span>2.500 m²</span>
                </div>
              </div>
            </div>

          </div>

          {/* Results Column */}
          <div className="lg:col-span-5 bg-white border border-amber-600/30 p-6 sm:p-8 rounded-2xl shadow-lg flex flex-col justify-between space-y-6">
            
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700 mb-3">
                <Calculator className="w-4 h-4" />
                <span>Hasil Estimasi Rencana Anggaran (RAB)</span>
              </div>

              <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-2">
                <span className="text-xs font-medium text-slate-600 block">Perkiraan Total Biaya Konstruksi:</span>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight tabular-nums">
                  {formatRupiah(estimatedCost)}
                </div>
                <div className="flex items-center justify-between text-xs text-slate-600 pt-2 border-t border-slate-200">
                  <span>Estimasi Durasi Konstruksi:</span>
                  <span className="font-bold text-amber-700 tabular-nums">± {estimatedMonths} Bulan Kerja</span>
                </div>
              </div>

              {/* RAB Allocation breakdown */}
              <div className="mt-5 space-y-2.5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-800 block">
                  Estimasi Alokasi Komponen Pekerjaan:
                </span>
                
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-slate-700">
                    <span>1. Pondasi &amp; Struktur Beton Bertulang (35%)</span>
                    <span className="tabular-nums font-semibold text-slate-950">{formatRupiah(estimatedCost * 0.35)}</span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-slate-950 h-full w-[35%]" />
                  </div>

                  <div className="flex justify-between text-slate-700 pt-1">
                    <span>2. Dinding, Atap &amp; Plafon (25%)</span>
                    <span className="tabular-nums font-semibold text-slate-950">{formatRupiah(estimatedCost * 0.25)}</span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-amber-600 h-full w-[25%]" />
                  </div>

                  <div className="flex justify-between text-slate-700 pt-1">
                    <span>3. Finishing Lantai, Cat &amp; Fasad (25%)</span>
                    <span className="tabular-nums font-semibold text-slate-950">{formatRupiah(estimatedCost * 0.25)}</span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-amber-500 h-full w-[25%]" />
                  </div>

                  <div className="flex justify-between text-slate-700 pt-1">
                    <span>4. Mekanikal, Elektrikal &amp; Sanitasi (15%)</span>
                    <span className="tabular-nums font-semibold text-slate-950">{formatRupiah(estimatedCost * 0.15)}</span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-slate-500 h-full w-[15%]" />
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2 mt-4 p-3 bg-amber-50/70 rounded-lg border border-amber-200 text-[11px] text-slate-700">
                <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <span>
                  Estimasi ini adalah acuan awal. Tim CV Asasta Multiarsi akan menyusun RAB fix setelah survei lokasi lapangan dan penyesuaian gambar desain kerja (DED).
                </span>
              </div>
            </div>

            {/* Direct WhatsApp submission button */}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-slate-950 hover:bg-amber-700 rounded-lg shadow-md transition-all active:scale-[0.98]"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Kirim Hasil Estimasi ke WhatsApp</span>
            </a>

          </div>

        </div>

      </div>
    </section>
  );
};
