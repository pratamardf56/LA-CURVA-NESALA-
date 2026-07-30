import React, { useEffect, useRef } from 'react';
import { ACHIEVEMENT_DATA } from '../data/siteData';
import './Achievement.css';

const Achievement = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.achievement-card').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section achievement-section" id="prestasi" ref={sectionRef}>
      <div className="container">
        <div className="section-header-centered">
          <div className="section-eyebrow gold">Kebanggaan Kami</div>
          <h2 className="section-title">
            Prestasi <span className="text-gradient-gold">Sekolah</span>
          </h2>
          <p className="section-subtitle">
            Bukti nyata dedikasi dan kerja keras seluruh keluarga besar
            SMKN 1 Lemahsugih bersama La Curva Nesala.
          </p>
        </div>

        <div className="achievement-grid">
          {ACHIEVEMENT_DATA.map((item) => (
            <div
              key={item.id}
              className={`achievement-card ach-${item.color}`}
            >
              <div className="ach-icon-wrapper">
                <span className="ach-icon">{item.icon}</span>
              </div>
              <div className="ach-content">
                <span className="ach-year">{item.year}</span>
                <h3 className="ach-title">{item.title}</h3>
                <p className="ach-desc">{item.description}</p>
              </div>
              <div className="ach-corner-glow" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievement;
