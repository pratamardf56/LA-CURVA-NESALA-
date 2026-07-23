// File ini digunakan untuk mengatur semua gambar dan konten data pada website.
// Anda dapat mengubah URL gambar di sini tanpa perlu mencari di banyak file komponen.

export const IMAGES = {
  heroBackground: '/Lacurva.jpg.jpeg',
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
 { id: 1, src: '/Lacurva1.jpg.jpeg', alt: 'La Curva Nesala 1', className: 'tall' },
  { id: 2, src: '/Lacurva2.jpg.jpeg', alt: 'Bendera Besar', className: 'wide' },
  { id: 3, src: '/Lacurva3.jpg.jpeg', alt: 'Koreografi', className: '' },
  { id: 4, src: '/Lacurva4.jpg.jpeg', alt: 'Chant Bersama', className: 'large' },
  { id: 5, src: '/Lacurva5.jpg.jpeg', alt: 'Selebrasi', className: '' },
  { id: 6, src: '/Lacurva6.jpg.jpeg', alt: 'Away Days', className: 'tall' },
];

export const MERCHANDISE_DATA = [

  {
  id: 1,
  name: 'Kaos Suporter "One Pride"',
  price: 'Rp 120.000',
  image: 'Kaos.jpeg',
  thumbnails: [
    '/kaos.jpeg'
  ]
},
  {
  id: 2,
  name: 'Syal Rajut Klasik',
  price: 'Rp 85.000',
  image: 'Sal.jpeg',
  thumbnails: [
    '/syal.jpeg'
  ]
},
  {
  id: 3,
  name: 'Stiker Pack Tribun',
  price: 'Rp 25.000',
  image: '/stiker.jpeg',
  thumbnails: [
    '/stiker.jpeg'
  ]
},
];
