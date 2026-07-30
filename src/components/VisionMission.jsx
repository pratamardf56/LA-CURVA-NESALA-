import React, { useEffect, useRef } from 'react';
import { IMAGES } from '../data/siteData';
import './VisionMission.css';

const VisionMission = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.vm-card').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 150);
            });
          }
        });
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const misiPoints = [
    'Membangun atmosfer positif dan kreatif di setiap pertandingan sekolah.',
    'Mendukung tim dengan koreografi dan chant yang terorganisir.',
    'Menjaga sportivitas dan rasa hormat terhadap lawan.',
    'Menumbuhkan rasa bangga dan solidaritas antar siswa.',
  ];

  return (
    <section
      className="vision-section"
      id="visi"
      ref={sectionRef}
    >
      {/* Background */}
      <div
        className="vm-background"
        style={{ backgroundImage: `url(${IMAGES.visionMissionBackground})` }}
      />
      <div className="vm-overlay" />

      <div className="container vm-container">
        <div className="section-header-centered vm-header">
          <div className="section-eyebrow gold">Landasan Kami</div>
          <h2 className="section-title">
            Visi <span className="text-gradient-gold">&</span> Misi
          </h2>
        </div>

        <div className="vm-grid">
          {/* Visi */}
          <div className="vm-card visi-card">
            <div className="vm-card-header">
              <span className="vm-label">VISI</span>
              <div className="vm-divider" />
            </div>
            <p className="vm-quote">
              "Menjadi komunitas suporter sekolah yang kreatif, sportif, dan menjadi
              kebanggaan SMKN 1 Lemahsugih — dari generasi ke generasi."
            </p>
            <div className="vm-ornament">V</div>
          </div>

          {/* Misi */}
          <div className="vm-card misi-card">
            <div className="vm-card-header">
              <span className="vm-label">MISI</span>
              <div className="vm-divider" />
            </div>
            <ul className="vm-misi-list">
              {misiPoints.map((point, i) => (
                <li key={i} className="vm-misi-item">
                  <span className="vm-misi-num">0{i + 1}</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="vm-ornament">M</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionMission;
