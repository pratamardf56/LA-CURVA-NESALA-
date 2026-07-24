import React from 'react';
import { Users } from 'lucide-react';
import './CTA.css';

const CTA = () => {
  return (
    <section className="cta-section">
      <div className="cta-bg"></div>
      <div className="container">
        <div className="cta-content">
          <h2 className="cta-title">
            Jadilah Bagian dari <br />
            <span className="text-gold">LA-CURVA SMKN 1 LEMAHSUGIH</span>
          </h2>
          <p className="cta-subtitle">
            Tunjukkan loyalitasmu. Bersama kita kuat, bersama kita juara!
          </p>
          <a href="https://instagram.com/la-curvanesala" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg cta-btn">
            <Users size={24} /> Gabung Sekarang
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTA;
