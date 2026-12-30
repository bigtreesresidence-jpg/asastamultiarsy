export interface Project {
  id: string;
  title: string;
  category: 'rumah' | 'gedung' | 'sekolah';
  categoryLabel: string;
  location: string;
  area: string;
  duration: string;
  year: string;
  status: 'Selesai 100%' | 'Masa Pemeliharaan' | 'On Progress';
  image: string;
  excerpt: string;
  description: string;
  specs: {
    label: string;
    value: string;
  }[];
  highlights: string[];
}

export const PROJECTS: Project[] = [
  {
    id: 'residence-dago',
    title: 'Hunian Tropis Modern & Paviliun',
    category: 'rumah',
    categoryLabel: 'Rumah Tinggal Mewah',
    location: 'Bandung, Jawa Barat',
    area: '420 m²',
    duration: '7 Bulan',
    year: '2025',
    status: 'Selesai 100%',
    image: '/src/assets/images/project_luxury_residence_1793066835636.jpg',
    excerpt: 'Pembangunan rumah tinggal 2 lantai berkonsep modern tropical dengan integrasi open-space, kolam renang pribadi, dan material alam.',
    description: 'Proyek pembangunan residensial mewah yang mengedepankan efisiensi sirkulasi udara dan pencahayaan alami. Struktur pondasi dirancang khusus untuk kondisi topografi berkontur dengan sistem pondasi cakar ayam bertulang teruji.',
    specs: [
      { label: 'Tipe Struktur', value: 'Beton Bertulang K-300 SNI' },
      { label: 'Dinding & Fasad', value: 'Bata Merah Plester Aci + Kisi-Kisi Conwood & Batu Alam Andesit' },
      { label: 'Lantai', value: 'Granite Tile 80x80cm Glazed Polished' },
      { label: 'Kusen & Pintu', value: 'Aluminium Powder Coating 4 inch & Kayu Jati Solid' },
      { label: 'Sanitasi & MEP', value: 'Toto Luxury Series, Smart Water Pressure System' },
      { label: 'Garansi Struktur', value: 'Garansi Konstruksi 12 Bulan Resmi CV Asasta Multiarsi' }
    ],
    highlights: [
      'Pondasi teruji beban seismik zona gempa Jawa Barat',
      'Pencahayaan LED ambient tersembunyi dengan efisiensi energi tinggi',
      'Private infinity pool dengan sistem sirkulasi overflow',
      'Selesai tepat waktu sesuai jadwal kurva S'
    ]
  },
  {
    id: 'office-nexus',
    title: 'Gedung Perkantoran Nexus Business Hub',
    category: 'gedung',
    categoryLabel: 'Gedung & Komersial',
    location: 'Kawasan Komersial Jawa Barat',
    area: '1.850 m²',
    duration: '11 Bulan',
    year: '2025',
    status: 'Selesai 100%',
    image: '/src/assets/images/project_office_building_1793066836427.jpg',
    excerpt: 'Gedung perkantoran 4 lantai dengan fasad curtain wall modern, kanopi cantilever struktural, dan tata ruang terbuka fleksibel.',
    description: 'Pembangunan fasilitas gedung perkantoran komersial berstandar corporate modern. Menghadirkan area lobby dengan double ceiling, efisiensi akustik antar lantai, dan sistem proteksi kebakaran terintegrasi.',
    specs: [
      { label: 'Tipe Struktur', value: 'Struktur Beton Bertulang K-350 & Rangka Baja WF' },
      { label: 'Fasad Bangunan', value: 'Curtain Wall Double Glazing Solar Reflective Glass & ACP Seven' },
      { label: 'Atap & Saluran', value: 'Dak Beton Waterproofing Membran Bakar 4mm' },
      { label: 'Fasilitas Mekanikal', value: 'Lift Penumpang 8 Orang, Sistem HVAC VRV Central' },
      { label: 'Sistem Keamanan', value: 'Sprinkler, Hydrant Pillar, Smoke Detector & CCTV Terpadu' },
      { label: 'Daya Listrik', value: 'Gardu Trafo 105 kVA + Genset Backup Otomatis ATS' }
    ],
    highlights: [
      'Pencapaian Zero Accident selama 11 bulan masa konstruksi',
      'Audit uji tekan beton kubus & silinder laboratorium bersertifikat',
      'Desain fasad modern hemat energi mengurangi radiasi panas masuk',
      'Serah terima tepat waktu lengkap dengan berkas As-Built Drawing & IMB/PBG'
    ]
  },
  {
    id: 'school-cendekia',
    title: 'Kampus & Fasilitas Sekolah Cendekia',
    category: 'sekolah',
    categoryLabel: 'Gedung Sekolah & Pendidikan',
    location: 'Bandung Timur, Jawa Barat',
    area: '2.400 m²',
    duration: '9 Bulan',
    year: '2024',
    status: 'Selesai 100%',
    image: '/src/assets/images/project_school_campus_1793066836553.jpg',
    excerpt: 'Pembangunan gedung sekolah terpadu 3 lantai berwawasan ramah lingkungan dengan sirkulasi udara alami dan plaza aktivitas siswa.',
    description: 'Pembangunan kompleks fasilitas institusi pendidikan yang mencakup 24 ruang kelas multimedia, ruang laboratorium sains, aula serbaguna, dan koridor selasar beratap ramah cuaca. Tata letak bangunan memperhatikan keamanan dan mobilitas anak.',
    specs: [
      { label: 'Tipe Struktur', value: 'Portal Beton Bertulang Tahan Gempa SNI 2847' },
      { label: 'Dinding Pembatas', value: 'Bata Ringan Hebel Tebal 10cm + Insulasi Akustik' },
      { label: 'Sirkulasi & Fasad', value: 'Bata Terakota Ekspos & Kisi Jalusi Ventilasi Silang' },
      { label: 'Lantai Kelas', value: 'Homogeneous Tile 60x60cm Anti-Slip Kelas R10' },
      { label: 'Atap Bangunan', value: 'Rangka Baja Ringan Zincalume dengan Insulasi Glasswool Peredam Hujan' },
      { label: 'Fasilitas Sanitasi', value: 'Toilet Siswa Standar Higienis dengan Wastafel Otomatis' }
    ],
    highlights: [
      'Desain koridor terbuka mengoptimalkan pencahayaan dan angin alami',
      'Kapasitas tampung 800 siswa dengan jalur evakuasi tangga darurat lebar',
      'Material cat ramah lingkungan non-VOC aman bagi anak-anak',
      'Apresiasi dari pihak yayasan atas kerapian detail finishing'
    ]
  }
];

export const SERVICES = [
  {
    number: '01',
    title: 'Pembangunan Rumah Tinggal & Villa',
    subtitle: 'Konstruksi Hunian Mewah & Nyaman',
    desc: 'Mewujudkan rumah impian keluarga Anda dengan konstruksi berkualitas tinggi. Mulai dari desain arsitektural 3D presisi, pemilihan material kokoh, hingga finishing rapi bergaransi.',
    features: ['Desain denah & tampak 3D fotorealistis', 'Struktur pondasi kuat anti-retak', 'Transparansi spesifikasi material', 'Garansi retensi pemeliharaan']
  },
  {
    number: '02',
    title: 'Konstruksi Gedung & Perkantoran',
    subtitle: 'Komersial, Ruko & Pusat Bisnis',
    desc: 'Pengerjaan gedung bertingkat, showroom, ruko, dan perkantoran dengan manajemen proyek disiplin dan kurva S tepat waktu demi percepatan operasional bisnis Anda.',
    features: ['Struktur beton & baja bersertifikat', 'Instalasi MEP & Curtain Wall terintegrasi', 'Standar keselamatan kerja K3 ketat', 'Bantuan pengurusan berkas teknis PBG/SLF']
  },
  {
    number: '03',
    title: 'Gedung Sekolah & Fasilitas Edukasi',
    subtitle: 'Infrastruktur Pendidikan Modern & Aman',
    desc: 'Spesialis pembangunan gedung sekolah, ruang kelas bertingkat, perpustakaan, asrama, dan laboratorium dengan standar keselamatan tinggi bagi institusi dan yayasan.',
    features: ['Ventilasi & pencahayaan alami optimal', 'Akustik ruangan kedap suara luar', 'Ramp & aksesibilitas ramah anak', 'Penyusunan RAB fleksibel sesuai dana yayasan']
  },
  {
    number: '04',
    title: 'Renovasi & Re-Desain Arsitektur',
    subtitle: 'Transformasi Ruang Lama Jadi Bernilai Tinggi',
    desc: 'Meningkatkan fungsi dan estetika bangunan lama. Melayani penambahan lantai, modernisasi tampak depan (fasad), perbaikan struktural, hingga penataan ulang denah.',
    features: ['Pemeriksaan kelayakan struktur eksisting', 'Penambahan lantai tanpa bongkar total', 'Modernisasi fasad arsitektur terkini', 'Pengerjaan rapi & minim gangguan sekitar']
  }
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Konsultasi & Pengumpulan Kebutuhan',
    desc: 'Diskusi gratis mengenai kebutuhan ruang, preferensi gaya arsitektur, rencana anggaran (budget), serta timeline pengerjaan.'
  },
  {
    step: '02',
    title: 'Survei Lapangan & Pengukuran',
    desc: 'Tim sipil dan arsitek CV Asasta Multiarsi datang langsung ke lokasi untuk mengukur lahan, kontur tanah, dan aksesibilitas lingkungan.'
  },
  {
    step: '03',
    title: 'Desain 3D & RAB Terperinci',
    desc: 'Penyusunan gambar kerja arsitektur, visualisasi 3D, serta Rencana Anggaran Biaya (RAB) terbuka tanpa ada biaya tersembunyi.'
  },
  {
    step: '04',
    title: 'MoU & Penandatanganan SPK',
    desc: 'Penyepakatan kontrak kerja resmi bermaterai yang memuat tahapan termin pembayaran, jadwal kurva S, dan pasal perlindungan hak klien.'
  },
  {
    step: '05',
    title: 'Pelaksanaan Proyek Berstandar K3',
    desc: 'Pembangunan diawasi langsung oleh site engineer berpengalaman dengan laporan progres mingguan lengkap berupa foto dan video.'
  },
  {
    step: '06',
    title: 'Serah Terima & Garansi Pemeliharaan',
    desc: 'Pengecekan bersama checklist kualitas (BAST) dan pemberian sertifikat masa pemeliharaan bergaransi resmi dari CV Asasta Multiarsi.'
  }
];
