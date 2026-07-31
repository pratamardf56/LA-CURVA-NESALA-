import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import BeritaPage from './pages/BeritaPage';
import GaleriPage from './pages/GaleriPage';
import VideoPage from './pages/VideoPage';
import TentangKamiPage from './pages/TentangKamiPage';
import SejarahPage from './pages/SejarahPage';
import VisiMisiPage from './pages/VisiMisiPage';
import KontakPage from './pages/KontakPage';
import TokoPage from './pages/TokoPage';
import { IMAGES } from './data/siteData';

const basename = import.meta.env.BASE_URL.replace(/\/+$/, '') || '/';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Layout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter basename={basename}>
      <ScrollToTop />
      <div
        className="global-background"
        style={{ backgroundImage: `url(${IMAGES.heroBackground})` }}
      >
        <div className="global-background-overlay"></div>
      </div>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/berita" element={<BeritaPage />} />
          <Route path="/galeri" element={<GaleriPage />} />
          <Route path="/video" element={<VideoPage />} />
          <Route path="/tentang-kami" element={<TentangKamiPage />} />
          <Route path="/sejarah" element={<SejarahPage />} />
          <Route path="/visi-misi" element={<VisiMisiPage />} />
          <Route path="/kontak" element={<KontakPage />} />
          <Route path="/toko" element={<TokoPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
