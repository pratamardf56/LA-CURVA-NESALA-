import React, { useState, useEffect, useCallback } from 'react';
import { Calendar, ArrowRight, Tag, X } from 'lucide-react';
import { NEWS_DATA } from '../data/siteData';
import './News.css';

const News = () => {
  const featured = NEWS_DATA.find(n => n.featured);
  const secondary = NEWS_DATA.filter(n => !n.featured);

  const [selectedImage, setSelectedImage] = useState(null);
  const [closing, setClosing] = useState(false);

  const openLightbox = (image) => {
    setClosing(false);
    setSelectedImage(image);
  };

  const closeLightbox = useCallback(() => {
    if (!selectedImage) return;
    setClosing(true);
    setTimeout(() => {
      setSelectedImage(null);
      setClosing(false);
    }, 300);
  }, [selectedImage]);

  useEffect(() => {
    if (!selectedImage) return;
    document.body.style.overflow = 'hidden';
    const handleKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedImage, closeLightbox]);

  return (
    <section className="section news-section" id="berita">
      <div className="container">
        <div className="section-header-centered">
          <div className="section-eyebrow">Info Terbaru</div>
          <h2 className="section-title">
            Berita <span className="text-gradient-blue">Terkini</span>
          </h2>
          <p className="section-subtitle">
            Update terbaru dari kegiatan, event, dan prestasi
            La Curva Nesala dan SMKN 1 Lemahsugih.
          </p>
        </div>

        <div className="news-layout">
          {/* Featured Card */}
          {featured && (
              <div className="news-card-featured">
                <div
                  className="news-img-wrapper"
                  onClick={() => openLightbox({ src: featured.image, alt: featured.title })}
                >
                  <img
                    src={featured.image}
                    alt={featured.title}
                    className="news-img"
                    loading="lazy"
                  />
                  <div className="news-img-overlay" />
                  <span className="news-category-badge">{featured.category}</span>
                </div>
              <div className="news-featured-body">
                <div className="news-meta">
                  <span className="news-date-tag">
                    <Calendar size={13} />
                    {featured.date}
                  </span>
                  <span className="news-cat-tag">
                    <Tag size={12} />
                    {featured.category}
                  </span>
                </div>
                <h3 className="news-featured-title">{featured.title}</h3>
                <p className="news-excerpt">{featured.excerpt}</p>
                <button className="news-read-more">
                  Baca Selengkapnya <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Secondary Cards */}
          <div className="news-secondary-col">
            {secondary.map(item => (
              <div className="news-card-secondary" key={item.id}>
                <div
                  className="news-sec-img-wrapper"
                  onClick={() => openLightbox({ src: item.image, alt: item.title })}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="news-sec-img"
                    loading="lazy"
                  />
                  <div className="news-img-overlay" />
                </div>
<div className="news-sec-body">

    <span className="news-category">
        {item.category}
    </span>

    <h3 className="news-sec-title">
        {item.title}
    </h3>

    <span className="news-date-tag">
        <Calendar size={12}/>
        {item.date}
    </span>

</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className={`news-lightbox ${closing ? 'closing' : ''}`}
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Preview gambar berita"
        >
          <button
            className="news-lightbox-close"
            onClick={(e) => {
              e.stopPropagation();
              closeLightbox();
            }}
            aria-label="Tutup gambar"
          >
            <X size={26} />
          </button>
          <div className="news-lightbox-body" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="news-lightbox-img"
            />
            <p className="news-lightbox-caption">{selectedImage.alt}</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default News;
