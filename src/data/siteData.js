// File ini digunakan untuk mengatur semua gambar dan konten data pada website.
// Anda dapat mengubah URL gambar di sini tanpa perlu mencari di banyak file komponen.

const base = import.meta.env.BASE_URL;

export const IMAGES = {
  heroBackground: `${base}Lacurva.jpg.jpeg`,
  heroSlides: [
    `${base}Lacurva.jpg.jpeg`,
    `${base}Lacurva1.jpg.jpeg`,
    `${base}Lacurva2.jpg.jpeg`,
  ],
  visionMissionBackground: `${base}Lacurva5.jpg.jpeg`,
  aboutImage: `${base}Lacurva3.jpg.jpeg`,
  koreografiBackground: `${base}Lacurva4.jpg.jpeg`,
  ctaBackground: `${base}Lacurva6.jpg.jpeg`,
  logoShield: new URL('../assets/logos/logo_lcn_shield.jpg', import.meta.url).href,
  logoCircle: new URL('../assets/logos/logo_lcn_circle.jpg', import.meta.url).href,
  logoSchool: new URL('../assets/logos/smkn1lms.webp', import.meta.url).href,
};

export const NEWS_DATA = [
  {
    id: 1,
    title: 'Koreografi 3D Siap Ditampilkan di Laga Final',
    date: '12 Oktober 2026',
    category: 'Koreografi',
    image: 'https://images.unsplash.com/photo-1508344928928-7165b67de128?q=80&w=2070&auto=format&fit=crop',
    excerpt: 'Tim kreatif LA-CURVA NESALA telah merampungkan persiapan koreografi 3D terbesar sepanjang sejarah sekolah.',
    featured: true,
  },
  {
    id: 2,
    title: 'Pembukaan Pendaftaran Anggota Baru Angkatan X',
    date: '10 Oktober 2026',
    category: 'Rekrutmen',
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=2005&auto=format&fit=crop',
    excerpt: 'Mari bergabung menjadi bagian dari keluarga besar pendukung tim sekolah kebanggaan kita.',
    featured: false,
  },
  {
    id: 3,
    title: 'Away Days: Ratusan Suporter Siap Birukan Kandang Lawan',
    date: '5 Oktober 2026',
    category: 'Away Days',
    image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=1974&auto=format&fit=crop',
    excerpt: 'Lebih dari 300 siswa telah mendaftar untuk tur tandang mendukung SMKN 1 NESALA minggu depan.',
    featured: false,
  },
];

export const GALLERY_DATA = [
  { id: 1, src: `${base}Lacurva1.jpg.jpeg`, alt: 'Aksi Tribun', category: 'Tribun', className: '' },
  { id: 2, src: `${base}Lacurva2.jpg.jpeg`, alt: 'Koreografi Tifo', category: 'Koreografi', className: '' },
  { id: 3, src: `${base}Lacurva3.jpg.jpeg`, alt: 'Kebersamaan Suporter', category: 'Tribun', className: '' },
  { id: 4, src: `${base}Lacurva4.jpg.jpeg`, alt: 'Koreografi Besar', category: 'Koreografi', className: '' },
  { id: 5, src: `${base}Lacurva5.jpg.jpeg`, alt: 'Away Days', category: 'Away Days', className: '' },
  { id: 6, src: `${base}Lacurva6.jpg.jpeg`, alt: 'Momen Kebanggaan', category: 'Tribun', className: '' },
];

export const MERCHANDISE_DATA = [
  {
    id: 1,
    name: 'Kaos Suporter "One Pride"',
    price: 'Rp 120.000',
    image: `${base}Kaos.jpg.jpeg`,
    thumbnails: [`${base}Kaos.jpg.jpeg`],
    badge: 'Best Seller',
  },
  {
    id: 2,
    name: 'Slayer',
    price: 'Rp 85.000',
    image: `${base}Slayer.jpg.jpeg`,
    thumbnails: [`${base}Slayer.jpg.jpeg`],
    badge: 'Limited',
  },
  {
    id: 3,
    name: 'Stiker Pack',
    price: 'Rp 25.000',
    image: `${base}stiker.png`,
    thumbnails: [`${base}stiker.png`],
    badge: 'New',
  },
];

export const HISTORY_DATA = [
  {
    id: 1,
    year: '2025',
    month: 'Januari',
    title: 'Lahirnya La Curva Nesala',
    description: 'Organisasi suporter resmi SMKN 1 Lemahsugih resmi dibentuk oleh sekelompok siswa yang bersemangat membawa budaya tribun ke lingkungan sekolah.',
    icon: '🔥',
  },
  {
    id: 2,
    year: '2025',
    month: 'Maret',
    title: 'Koreografi Perdana',
    description: 'La Curva Nesala menampilkan koreografi pertama di laga sekolah, memukau ratusan penonton dengan formasi bendera warna-warni.',
    icon: '🎭',
  },
  {
    id: 3,
    year: '2025',
    month: 'Juli',
    title: 'Launching Merchandise Resmi',
    description: 'Peluncuran lini merchandise pertama: kaos suporter, slayer, dan stiker pack. Seluruh keuntungan untuk dana koreografi.',
    icon: '👕',
  },
  {
    id: 4,
    year: '2026',
    month: 'Januari',
    title: '350+ Anggota Aktif',
    description: 'Pertumbuhan pesat — La Curva Nesala kini memiliki lebih dari 350 anggota aktif yang siap hadir di setiap pertandingan.',
    icon: '👥',
  },
  {
    id: 5,
    year: '2026',
    month: 'Oktober',
    title: 'Koreografi 3D Monumental',
    description: 'Persiapan koreografi 3D terbesar sepanjang sejarah untuk laga final, melibatkan seluruh anggota dan ratusan suporter umum.',
    icon: '🏆',
  },
];

export const ACHIEVEMENT_DATA = [
  {
    id: 1,
    year: '2025',
    title: 'Best Supporter Display',
    description: 'Penghargaan koreografi terbaik tingkat kabupaten dalam turnamen antar sekolah se-Majalengka.',
    icon: '🏅',
    color: 'gold',
  },
  {
    id: 2,
    year: '2025',
    title: 'Juara 1 Futsal Putra',
    description: 'Tim SMKN 1 Lemahsugih meraih gelar juara futsal putra dengan dukungan penuh La Curva Nesala.',
    icon: '⚽',
    color: 'blue',
  },
  {
    id: 3,
    year: '2026',
    title: '350+ Anggota Aktif',
    description: 'Melampaui target keanggotaan dalam waktu kurang dari setahun — menjadi komunitas suporter terbesar di sekolah.',
    icon: '🔥',
    color: 'gold',
  },
  {
    id: 4,
    year: '2026',
    title: 'Koreografi Terbesar',
    description: 'Merencanakan dan menampilkan koreografi 3D pertama dalam sejarah turnamen pelajar Majalengka.',
    icon: '🎭',
    color: 'blue',
  },
  {
    id: 5,
    year: '2025',
    title: 'Komunitas Paling Aktif',
    description: 'Diakui sebagai organisasi ekstrakurikuler paling aktif dan kreatif di lingkungan SMKN 1 Lemahsugih.',
    icon: '⭐',
    color: 'gold',
  },
  {
    id: 6,
    year: '2026',
    title: 'Media Sosial Tumbuh',
    description: 'Akun Instagram La Curva Nesala berkembang pesat menjadi salah satu akun suporter sekolah paling aktif di Jawa Barat.',
    icon: '📱',
    color: 'blue',
  },
];

export const EVENT_DATA = [
  {
    id: 1,
    title: 'Grand Final Futsal SMKN 1',
    date: '15 November 2026',
    location: 'Lapangan SMKN 1 Lemahsugih',
    image: `${base}Lacurva1.jpg.jpeg`,
    status: 'upcoming',
  },
  {
    id: 2,
    title: 'Rekrutmen Anggota Baru Angkatan X',
    date: '1 Oktober 2026',
    location: 'Aula SMKN 1 Lemahsugih',
    image: `${base}Lacurva2.jpg.jpeg`,
    status: 'upcoming',
  },
  {
    id: 3,
    title: 'Away Days — Turnamen Kabupaten',
    date: '20 September 2026',
    location: 'GOR Majalengka',
    image: `${base}Lacurva3.jpg.jpeg`,
    status: 'done',
  },
  {
    id: 4,
    title: 'Peluncuran Merchandise Musim Baru',
    date: '5 September 2026',
    location: 'SMKN 1 Lemahsugih',
    image: `${base}Lacurva4.jpg.jpeg`,
    status: 'done',
  },
];

export const KOREOGRAFI_DATA = [
  {
    id: 1,
    title: 'Tifo "ONE PRIDE"',
    year: '2025',
    description: 'Koreografi perdana dengan 200 anggota. Formasi bendera merah putih biru membentuk tulisan "ONE PRIDE".',
    image: `${base}Lacurva4.jpg.jpeg`,
  },
  {
    id: 2,
    title: 'Koreografi "FORZA CURVA"',
    year: '2025',
    description: 'Koreografi kedua dengan efek gelombang warna. Melibatkan seluruh tribun barat dengan koordinasi penuh.',
    image: `${base}Lacurva5.jpg.jpeg`,
  },
  {
    id: 3,
    title: 'Tifo 3D "NESALA FOREVER"',
    year: '2026',
    description: 'Koreografi terbesar dalam sejarah La Curva Nesala. Efek tiga dimensi dengan ratusan kertas warna.',
    image: `${base}Lacurva6.jpg.jpeg`,
  },
];
