import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { KOREOGRAFI_DATA } from '../data/siteData';
import './Koreografi.css';

const Koreografi = () => {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrent(prev => (prev + 1) % KOREOGRAFI_DATA.length);
    }, 6000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const goTo = (idx) => {
    setCurrent(idx);
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrent(prev => (prev + 1) % KOREOGRAFI_DATA.length);
    }, 6000);
  };

  const prev = () => goTo((current - 1 + KOREOGRAFI_DATA.length) % KOREOGRAFI_DATA.length);
  const next = () => goTo((current + 1) % KOREOGRAFI_DATA.length);

  const active = KOREOGRAFI_DATA[current];

  return (
    <section className="koreografi-section" id="koreografi">
      {/* Full-width BG Slides */}
      {KOREOGRAFI_DATA.map((item, idx) => (
        <div
          key={item.id}
          className={`koreo-bg-slide ${idx === current ? 'active' : ''}`}
          style={{ backgroundImage: `url(${item.image})` }}
        />
      ))}
      <div className="koreo-overlay" />

      <div className="container koreo-content">
        {/* Label */}
        <div className="section-eyebrow gold koreo-eyebrow">Tifo & Koreografi</div>

        {/* Info */}
        <div className={`koreo-info ${loaded ? 'loaded' : ''}`}>
          <span className="koreo-year">{active.year}</span>
          <h2 className="koreo-title">{active.title}</h2>
          <p className="koreo-desc">{active.description}</p>
        </div>

        {/* Controls */}
        <div className="koreo-controls">
          <button className="koreo-nav-btn" onClick={prev} aria-label="Sebelumnya">
            <ChevronLeft size={24} />
          </button>
          <div className="koreo-dots">
            {KOREOGRAFI_DATA.map((_, idx) => (
              <button
                key={idx}
                className={`koreo-dot ${idx === current ? 'active' : ''}`}
                onClick={() => goTo(idx)}
                aria-label={`Koreografi ${idx + 1}`}
              />
            ))}
          </div>
          <button className="koreo-nav-btn" onClick={next} aria-label="Berikutnya">
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Koreografi;
