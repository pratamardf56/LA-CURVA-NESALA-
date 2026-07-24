// File ini digunakan untuk mengatur semua gambar dan konten data pada website.
// Anda dapat mengubah URL gambar di sini tanpa perlu mencari di banyak file komponen.

const base = import.meta.env.BASE_URL;

export const IMAGES = {
  heroBackground: `${base}Lacurva.jpg.jpeg`,
  visionMissionBackground: 'https://images.unsplash.com/photo-1574629810360-7efbb1925713?q=80&w=1964&auto=format&fit=crop',
};

export const NEWS_DATA = [
  {
    id: 1,
    title: 'Koreografi 3D Siap Ditampilkan di Laga Final',
    date: '12 Oktober 2026',
    image: 'https://images.unsplash.com/photo-1508344928928-7165b67de128?q=80&w=2070&auto=format&fit=crop',
    excerpt: 'Tim kreatif LA-CURVA NESALA telah merampungkan persiapan koreografi 3D terbesar sepanjang sejarah sekolah.'
  },
  {
    id: 2,
    title: 'Pembukaan Pendaftaran Anggota Baru Angkatan X',
    date: '10 Oktober 2026',
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=2005&auto=format&fit=crop',
    excerpt: 'Mari bergabung menjadi bagian dari keluarga besar pendukung tim sekolah kebanggaan kita.'
  },
  {
    id: 3,
    title: 'Away Days: Ratusan Suporter Siap Birukan Kandang Lawan',
    date: '5 Oktober 2026',
    image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=1974&auto=format&fit=crop',
    excerpt: 'Lebih dari 300 siswa telah mendaftar untuk tur tandang mendukung SMA NESALA minggu depan.'
  }
];

export const GALLERY_DATA = [ 
 { id: 1, src: `${base}Lacurva1.jpg.jpeg`, alt: 'LA-CURVA 1', className: 'tall' },
  { id: 2, src: `${base}Lacurva2.jpg.jpeg`, alt: 'LA-CURVA 1', className: 'wide' },
  { id: 3, src: `${base}Lacurva3.jpg.jpeg`, alt: 'LA-CURVA 1', className: '' },
  { id: 4, src: `${base}Lacurva4.jpg.jpeg`, alt: 'LA-CURVA 1', className: 'large' },
  { id: 5, src: `${base}Lacurva5.jpg.jpeg`, alt: 'LA-CURVA 1', className: '' },
  { id: 6, src: `${base}Lacurva6.jpg.jpeg`, alt: 'LA-CURVA 1', className: 'tall' },
];

export const MERCHANDISE_DATA = [

  {
  id: 1,
  name: 'Kaos Suporter "One Pride"',
  price: 'Rp 120.000',
  image: `${base}Kaos.jpg.jpeg`,
  thumbnails: [
    `${base}Kaos.jpg.jpeg`
  ]
},
  {
  id: 2,
  name: 'Slayer',
  price: 'Rp 85.000',
  image: `${base}Slayer.jpg.jpeg`,
  thumbnails: [
    `${base}Slayer.jpg.jpeg`
  ]
},
  {
  id: 3,
  name: 'Stiker Pack',
  price: 'Rp 25.000',
  image: `${base}stiker.png`,
  thumbnails: [
    `${base}stiker.png`
  ]
},
];
