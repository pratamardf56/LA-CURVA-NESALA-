import React, { useEffect, useRef, useState } from 'react';
import './MatchSchedule.css';
import logoSekolah from '../assets/logos/smkn1lms.webp';
import logoLcnShield from '../assets/logos/logo_lcn_shield.jpg';
import logoLcnCircle from '../assets/logos/logo_lcn_circle.jpg';

/**
 * Komponen yang memuat gambar dan menghapus background putih/terang
 * menggunakan Canvas API, sehingga logo tampil transparan di atas
 * background gelap tanpa merusak warna logo itu sendiri.
 */
const TransparentBgImg = ({ src, alt, className, threshold = 230 }) => {
  const [processedSrc, setProcessedSrc] = useState(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        // Jika piksel putih/terang → jadikan transparan
        if (r >= threshold && g >= threshold && b >= threshold) {
          data[i + 3] = 0;
        }
      }

      ctx.putImageData(imageData, 0, 0);
      setProcessedSrc(canvas.toDataURL('image/png'));
    };
    img.src = src;
  }, [src, threshold]);

  // Tampilkan gambar asli sementara proses belum selesai
  return (
    <img
      src={processedSrc || src}
      alt={alt}
      className={className}
    />
  );
};

const MatchSchedule = () => {
  return (
    <section className="section logo-section" id="jadwal">
      <div className="container">
        <h2 className="section-title text-center animate-fade">
          <span className="text-gradient">Logo Kebanggaan</span> Sekolah
        </h2>
        
        <div className="logo-container">
          {/* Baris Atas: Logo SMKN 1 LEMAHSUGIH */}
          <div className="logo-top-row animate-fade delay-1">
            <div className="logo-card">
              <div className="logo-image-wrapper logo-image-wrapper--transparent">
                <TransparentBgImg
                  src={logoSekolah}
                  alt="Logo SMKN 1 LEMAHSUGIH"
                  className="logo-img"
                  threshold={230}
                />
              </div>
              <h3 className="logo-title">SMKN 1 LEMAHSUGIH</h3>
              <span className="logo-subtitle">Pilar Pendidikan &amp; Karakter</span>
            </div>
          </div>

          {/* Baris Bawah: Logo LA-CURVA NESALA Shield & Circle */}
          <div className="logo-bottom-row animate-fade delay-2">
            
            {/* Logo Left: LA-CURVA NESALA Shield */}
            <div className="logo-card">
              <div className="logo-image-wrapper">
                <img
                  src={logoLcnShield}
                  alt="Logo LA-CURVA NESALA - High Mentality Supporter"
                  className="logo-img"
                />
              </div>
              <h3 className="logo-title">LA-CURVA NESALA</h3>
              <span className="logo-subtitle">Loyalitas Tanpa Batas</span>
            </div>

            {/* Vertical separation line (hidden in mobile) */}
            <div className="logo-divider"></div>

            {/* Logo Right: LA-CURVA NESALA Circle */}
            <div className="logo-card">
              <div className="logo-image-wrapper">
                <img
                  src={logoLcnCircle}
                  alt="Logo LA-CURVA NESALA - Strength In Unity"
                  className="logo-img"
                />
              </div>
              <h3 className="logo-title">STRENGTH IN UNITY</h3>
              <span className="logo-subtitle">Semangat &amp; Kebersamaan</span>
            </div>

          </div>
        </div>

        {/* Deskripsi di bawah logo */}
        <p className="logo-description text-center animate-fade delay-3">
          Tiga logo ini merupakan simbol identitas dan kebanggaan SMKN 1 LEMAHSUGIH serta LA-CURVA NESALA sebagai wujud persatuan, loyalitas, dan semangat seluruh keluarga besar sekolah.
        </p>
      </div>
    </section>
  );
};

export default MatchSchedule;
