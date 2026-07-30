import React, { useState, useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_DATA } from '../data/siteData';
import './Gallery.css';

const Gallery = () => {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const sectionRef = useRef(null);

  // Semua foto langsung ditampilkan
  const filtered = GALLERY_DATA;

  // Scroll Reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.gallery-item').forEach((el, i) => {
              setTimeout(() => {
                el.classList.add('visible');
              }, i * 80);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  // Keyboard Navigation
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      }

      if (e.key === 'ArrowRight') {
        setLightboxIndex((i) => (i + 1) % filtered.length);
      }

      if (e.key === 'ArrowLeft') {
        setLightboxIndex((i) => (i - 1 + filtered.length) % filtered.length);
      }
    };

    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, filtered.length]);

  return (
    <section
      className="section gallery-section"
      id="galeri"
      ref={sectionRef}
    >
      <div className="container">

        <div className="section-header-centered">
          <div className="section-eyebrow">
            Momen Kami
          </div>

          <h2 className="section-title">
            Galeri <span className="text-gradient-blue">Foto</span>
          </h2>

          <p className="section-subtitle">
            Keringat, tawa, dan kebersamaan di setiap sudut tribun.
            Momen yang menjadi sejarah La Curva Nesala.
          </p>
        </div>

        {/* Gallery Grid */}

        <div className="gallery-grid">

          {filtered.map((item, idx) => (

            <div
              key={item.id}
              className={`gallery-item ${item.className || ''}`}
              onClick={() => setLightboxIndex(idx)}
            >

              <img
                src={item.src}
                alt={item.alt}
                className="gallery-img"
                loading="lazy"
              />

              <div className="gallery-overlay">

                <span className="gallery-overlay-cat">
                  {item.category}
                </span>

                <span className="gallery-overlay-title">
                  {item.alt}
                </span>

                <div className="gallery-expand-icon">

                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
                  </svg>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* LIGHTBOX */}

      {lightboxIndex !== null && (

        <div
          className="lightbox"
          onClick={() => setLightboxIndex(null)}
        >

          <button
            className="lightbox-close"
            onClick={() => setLightboxIndex(null)}
          >
            <X size={28}/>
          </button>

          <button
            className="lightbox-nav lightbox-prev"
            onClick={(e)=>{
              e.stopPropagation();
              setLightboxIndex(i =>
                (i - 1 + filtered.length) % filtered.length
              );
            }}
          >
            <ChevronLeft size={34}/>
          </button>

          <div
            className="lightbox-content"
            onClick={(e)=>e.stopPropagation()}
          >

            <img
              src={filtered[lightboxIndex].src}
              alt={filtered[lightboxIndex].alt}
              className="lightbox-img"
            />

            <div className="lightbox-info">

              <span className="lightbox-caption">
                {filtered[lightboxIndex].alt}
              </span>

              <span className="lightbox-counter">
                {lightboxIndex + 1} / {filtered.length}
              </span>

            </div>

          </div>

          <button
            className="lightbox-nav lightbox-next"
            onClick={(e)=>{
              e.stopPropagation();
              setLightboxIndex(i =>
                (i + 1) % filtered.length
              );
            }}
          >
            <ChevronRight size={34}/>
          </button>

        </div>

      )}

    </section>
  );
};

export default Gallery;