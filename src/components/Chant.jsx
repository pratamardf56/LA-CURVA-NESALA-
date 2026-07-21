import React from 'react';
import { PlayCircle, Download } from 'lucide-react';
import './Chant.css';

const Chant = () => {
  return (
    <section className="section chant-section" id="chant">
      <div className="container">
        <div className="chant-content">
          <div className="chant-header">
            <h2 className="section-title text-left">
              Chant <span className="text-gradient">Minggu Ini</span>
            </h2>
            <p className="chant-subtitle">
              Hafalkan dan nyanyikan bersama dengan lantang di tribun untuk membakar semangat tim!
            </p>
          </div>
          
          <div className="chant-card">
            <h3 className="chant-title">"Terbang Tinggi NESALA"</h3>
            
            <div className="chant-lyrics">
              <p>Ooo... Ooo... Ooo...</p>
              <p>Di sini kami selalu ada</p>
              <p>Berdiri tegak bersuara</p>
              <p>Untukmu pahlawan sekolah</p>
              <p>Terbanglah tinggi kau NESALA!</p>
              <p>(...)</p>
            </div>
            
            <div className="chant-actions">
              <button className="btn btn-primary chant-btn">
                <PlayCircle size={24} /> Putar Audio
              </button>
              <button className="btn btn-outline chant-btn">
                <Download size={24} /> Download PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Chant;
