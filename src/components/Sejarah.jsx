import React, { useEffect, useRef } from 'react';
import './Sejarah.css';

const Sejarah = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.sejarah-card').forEach((el) => {
              el.classList.add('visible');
            });
          }
        });
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section sejarah-section" id="sejarah" ref={sectionRef}>
      <div className="container">
        <div className="section-header-centered sejarah-header">
          <div className="section-eyebrow">Perjalanan Kami</div>
          <h2 className="section-title">
            Sejarah <span className="text-gradient-blue">La Curva</span>
          </h2>
        </div>

        <div className="sejarah-card">
          <div className="sejarah-divider" />
          <div className="sejarah-story">
            <p>
              La Curva Nesala lahir pada Januari 2025 dari semangat sekelompok siswa
              SMKN 1 Lemahsugih yang ingin menghadirkan budaya tribun yang hidup.
              Berawal dari sekadar teriakan dukungan, gerakan kecil itu tumbuh menjadi
              komunitas suporter yang terorganisir, kreatif, dan penuh kebanggaan.
            </p>
            <p>
              Maret 2025 menjadi titik bersejarah ketika koreografi perdana ditampilkan
              dan berhasil memukau ratusan penonton. Disusul peluncuran merchandise
              resmi pada Juli 2025 yang seluruh keuntungannya dialokasikan untuk dana
              koreografi. Kini, dengan lebih dari 350 anggota aktif, La Curva Nesala
              terus melangkah — mempersiapkan koreografi 3D monumental untuk laga final.
            </p>
            <p>
              Lebih dari sekadar suporter, La Curva Nesala adalah rumah bagi semangat,
              sportivitas, dan kebanggaan sekolah. Satu sekolah, satu suara, satu
              kebanggaan — untuk selamanya.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sejarah;
