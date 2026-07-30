import React, { useEffect, useRef } from 'react';
import { Users, Shield, Award, Calendar } from 'lucide-react';
import { IMAGES } from '../data/siteData';
import './About.css';

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 120);
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const strengths = [
    { icon: <Users size={20} />, label: '350+ Anggota Aktif', desc: 'Komunitas solid yang terus berkembang' },
    { icon: <Shield size={20} />, label: 'Organisasi Resmi', desc: 'Diakui oleh pihak sekolah SMKN 1 Lemahsugih' },
    { icon: <Award size={20} />, label: 'Koreografi Terbaik', desc: 'Penghargaan best supporter display tingkat kabupaten' },
  ];

  return (
    <section className="section about-section" id="tentang" ref={sectionRef}>
      <div className="container">
        <div className="about-grid">
          {/* Text Side */}
          <div className="about-text-col">
            <div className="section-eyebrow reveal">Tentang Kami</div>
            <h2 className="section-title about-title reveal">
              Lebih dari Sekadar<br />
              <span className="text-gradient-blue">Suporter</span>
            </h2>
            <div className="section-divider reveal" />
            <p className="about-desc reveal">
              LA-CURVA NESALA adalah organisasi suporter resmi SMKN 1 Lemahsugih, Majalengka.
              Kami bukan hanya sekelompok siswa yang berteriak di tribun — kami adalah keluarga
              yang membangun budaya mendukung tim sekolah dengan <strong>kreativitas, sportivitas,
              dan kebersamaan</strong> tanpa batas.
            </p>
            <p className="about-desc reveal delay-1">
              Sejak berdiri pada 2025, kami telah menampilkan berbagai koreografi memukau,
              membangun komunitas yang solid, dan membuktikan bahwa semangat suporter
              sejati bisa lahir di lingkungan sekolah.
            </p>

            {/* Strengths */}
            <div className="about-strengths reveal delay-2">
              {strengths.map((item, i) => (
                <div className="about-strength-item" key={i}>
                  <div className="about-strength-icon">{item.icon}</div>
                  <div>
                    <p className="about-strength-label">{item.label}</p>
                    <p className="about-strength-desc">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="about-actions reveal delay-3">
              <a href="#sejarah" className="btn btn-primary">
                Lihat Sejarah Kami
              </a>
              <a href="#visi" className="btn btn-outline">
                Visi & Misi
              </a>
            </div>
          </div>

          {/* Image Side */}
          <div className="about-image-col reveal-right">
            <div className="about-image-wrapper">
              <img
                src={IMAGES.aboutImage}
                alt="La Curva Nesala - Kebersamaan Suporter"
                className="about-image"
              />
              <div className="about-image-overlay" />
              {/* Badge */}
              <div className="about-badge">
                <Calendar size={18} />
                <div>
                  <span className="about-badge-num">2025</span>
                  <span className="about-badge-label">Berdiri</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
