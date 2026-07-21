// File ini digunakan untuk mengatur semua gambar dan konten data pada website.
// Anda dapat mengubah URL gambar di sini tanpa perlu mencari di banyak file komponen.

export const IMAGES = {
  heroBackground: '/stadium_background.png',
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
  { id: 1, src: 'https://images.unsplash.com/photo-1574629810360-7efbb1925713?q=80&w=1964&auto=format&fit=crop', alt: 'Suporter Tribun', className: 'tall' },
  { id: 2, src: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=2070&auto=format&fit=crop', alt: 'Bendera Besar', className: 'wide' },
  { id: 3, src: 'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?q=80&w=2049&auto=format&fit=crop', alt: 'Koreografi', className: '' },
  { id: 4, src: 'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?q=80&w=2070&auto=format&fit=crop', alt: 'Chant Bersama', className: 'large' },
  { id: 5, src: 'https://images.unsplash.com/photo-1518605368461-1e1e38ce716d?q=80&w=2072&auto=format&fit=crop', alt: 'Selebrasi', className: '' },
  { id: 6, src: 'https://images.unsplash.com/photo-1519315901367-f34bf9150668?q=80&w=2070&auto=format&fit=crop', alt: 'Away Days', className: 'tall' },
];

export const MERCHANDISE_DATA = [
  { 
    id: 1, 
    name: 'Kaos Suporter "One Pride"', 
    price: 'Rp 120.000', 
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2080&auto=format&fit=crop',
    thumbnails: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2080&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1503342394128-c104d54dba01?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1974&auto=format&fit=crop'
    ]
  },
  { 
    id: 3, 
    name: 'Syal Rajut Klasik', 
    price: 'Rp 85.000', 
    image: 'https://images.unsplash.com/photo-1606248897733-149b2c349dfc?q=80&w=1974&auto=format&fit=crop',
    thumbnails: [
      'https://images.unsplash.com/photo-1606248897733-149b2c349dfc?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?q=80&w=1974&auto=format&fit=crop'
    ]
  },
  { 
    id: 5, 
    name: 'Stiker Pack Tribun', 
    price: 'Rp 25.000', 
    image: 'https://images.unsplash.com/photo-1628151015968-3a4429e9ef04?q=80&w=2072&auto=format&fit=crop',
    thumbnails: [
      'https://images.unsplash.com/photo-1628151015968-3a4429e9ef04?q=80&w=2072&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1572375992501-4b0892d50c69?q=80&w=1973&auto=format&fit=crop'
    ]
  },
];
