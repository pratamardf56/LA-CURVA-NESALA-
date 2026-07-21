import React from 'react';
import { Maximize } from 'lucide-react';
import { GALLERY_DATA } from '../data/siteData';
import './Gallery.css';

const Gallery = () => {
  return (
    <section className="section gallery-section" id="galeri">
      <div className="container">
        <h2 className="section-title">
          Galeri <span className="text-gradient">LA-CURVA</span>
        </h2>
        <p className="section-subtitle">
          Momen-momen tak terlupakan di atas tribun. Keringat, air mata, dan kebanggaan menjadi satu.
        </p>

        <div className="gallery-grid">
          {GALLERY_DATA.map(item => (
            <div className={`gallery-item ${item.className}`} key={item.id}>
              <img src={item.src} alt={item.alt} className="gallery-img" />
              <div className="gallery-overlay">
                <Maximize size={32} className="zoom-icon" />
                <span className="gallery-caption">{item.alt}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center" style={{ marginTop: '40px' }}>
          <button className="btn btn-outline">Lihat Lebih Banyak</button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
