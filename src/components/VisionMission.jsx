import React from 'react';
import { IMAGES } from '../data/siteData';
import './VisionMission.css';

const VisionMission = () => {
  return (
    <section className="section vision-section" id="visi" style={{ backgroundImage: `url(${IMAGES.visionMissionBackground})` }}>
      <div className="vision-bg-overlay"></div>
      <div className="container vision-content">
        <h2 className="vision-title animate-fade-up">
          <span className="text-blue">VISI</span> & <span className="text-gold">MISI</span>
        </h2>
        <div className="vision-text-wrapper animate-fade-up delay-1">
          <p className="vision-text">
            "Membangun budaya mendukung tim sekolah secara sportif, kreatif, kompak, 
            dan menjunjung tinggi rasa hormat terhadap lawan."
          </p>
        </div>
      </div>
    </section>
  );
};

export default VisionMission;
