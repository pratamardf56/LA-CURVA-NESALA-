import React, { useEffect, useRef } from 'react';
import { IMAGES } from '../data/siteData';
import './SchoolLogos.css';

const SchoolLogos = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.logo-item').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 200);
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
    <section className="school-logos-section" id="logo-sekolah" ref={sectionRef}>
      <div className="logos-bg-line" />
      <div className="container">
        <div className="section-header-centered">
          <div className="section-eyebrow">Identitas Kami</div>
          <h2 className="section-title">
            Logo <span className="text-gradient-blue">Kebanggaan</span>
          </h2>
          <p className="section-subtitle">
            Dua lambang yang menjadi fondasi identitas kami — sekolah yang kami cintai
            dan komunitas yang kami bangun bersama.
          </p>
        </div>

        <div className="logos-showcase">
          {/* La Curva Logo */}
          <div className="logo-item">
            <div className="logo-glow-wrapper">
              <div className="logo-glow blue-glow" />
              <div className="logo-img-container">
                <img
                  src={IMAGES.logoShield}
                  alt="La Curva Nesala Logo"
                  className="logo-showcase-img"
                />
              </div>
            </div>
            <div className="logo-info">
              <h3 className="logo-name">LA-CURVA NESALA</h3>
              <p className="logo-tagline">Organisasi Suporter Resmi</p>
              <div className="logo-badges">
                <span className="badge badge-blue">Suporter</span>
                <span className="badge badge-blue">2025</span>
              </div>
            </div>
          </div>

          {/* Center Divider */}
          <div className="logos-separator">
            <div className="logos-sep-line" />
            <span className="logos-sep-x">×</span>
            <div className="logos-sep-line" />
          </div>

          {/* School Logo */}
          <div className="logo-item">
            <div className="logo-glow-wrapper">
              <div className="logo-glow gold-glow" />
              <div className="logo-img-container gold-border">
                <img
                  src={IMAGES.logoSchool}
                  alt="SMKN 1 Lemahsugih Logo"
                  className="logo-showcase-img"
                />
              </div>
            </div>
            <div className="logo-info">
              <h3 className="logo-name">SMKN 1 LEMAHSUGIH</h3>
              <p className="logo-tagline">Sekolah Kebanggaan Kami</p>
              <div className="logo-badges">
                <span className="badge badge-gold">Majalengka</span>
                <span className="badge badge-gold">Jawa Barat</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SchoolLogos;
