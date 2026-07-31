import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { HISTORY_DATA } from '../data/siteData';
import './History.css';

const INITIAL_VISIBLE = 3;

const History = () => {
  const sectionRef = useRef(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.history-item').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 150);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const timer = setTimeout(() => {
      sectionRef.current?.querySelectorAll('.history-item:not(.visible)').forEach((el, i) => {
        setTimeout(() => el.classList.add('visible'), i * 150);
      });
    }, 50);
    return () => clearTimeout(timer);
  }, [expanded]);

  return (
    <section className="section history-section" id="sejarah" ref={sectionRef}>
      <div className="container">
        <div className="section-header-centered">
          <div className="section-eyebrow gold">Perjalanan Kami</div>
          <h2 className="section-title">
            Sejarah <span className="text-gradient-gold">La Curva</span>
          </h2>
          <p className="section-subtitle">
            Dari sekelompok siswa penuh semangat, lahirlah komunitas suporter yang
            kini menjadi kebanggaan SMKN 1 Lemahsugih.
          </p>
        </div>

        <div className="history-timeline">
          {/* Center Line */}
          <div className="history-center-line" />

          {HISTORY_DATA.map((item, index) => {
            if (!expanded && index >= INITIAL_VISIBLE) return null;
            return (
              <div
                key={item.id}
                className={`history-item ${index % 2 === 0 ? 'left' : 'right'}`}
              >
                {/* Year Badge (center) */}
                <div className="history-year-badge">
                  <span className="history-year">{item.year}</span>
                  <span className="history-dot" />
                </div>

                {/* Card */}
                <div className="history-card">
                  <div className="history-icon">{item.icon}</div>
                  <div className="history-card-content">
                    <span className="history-month">{item.month}</span>
                    <h3 className="history-card-title">{item.title}</h3>
                    <p className="history-card-desc">{item.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="history-toggle">
          <button
            className="history-toggle-btn"
            onClick={() => setExpanded(prev => !prev)}
            aria-expanded={expanded}
          >
            {expanded ? (
              <>
                Lihat Lebih Sedikit <ChevronUp size={18} />
              </>
            ) : (
              <>
                Lihat Lebih Banyak <ChevronDown size={18} />
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
};

export default History;
