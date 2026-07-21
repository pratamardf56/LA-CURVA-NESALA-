import React, { useEffect, useState } from 'react';
import { ArrowRight, Image as ImageIcon } from 'lucide-react';
import { IMAGES } from '../data/siteData';
import './Hero.css';

const Hero = () => {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setOffsetY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="hero" id="home">
      <div 
        className="hero-background"
        style={{ 
          transform: `translateY(${offsetY * 0.5}px)`,
          backgroundImage: `url(${IMAGES.heroBackground})`
        }}
      >
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container hero-content">
        <h1 className="hero-title animate-fade-up">
          <span className="text-gradient">ONE SCHOOL</span>
          <br />
          <span className="text-blue mx-2">•</span>
          <span className="text-white">ONE PRIDE</span>
        </h1>
        
        <p className="hero-subtitle animate-fade-up delay-1">
          Mendukung Tim Sekolah dengan Sportivitas, Kreativitas, dan Kebersamaan.
          SMKN 1 LEMAHSUGIH
        </p>
        
        <div className="hero-actions animate-fade-up delay-2">
          <a href="https://instagram.com/la-curvanesala" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
            Gabung Sekarang <ArrowRight size={20} />
          </a>
          <a href="#galeri" className="btn btn-outline btn-lg">
            Lihat Galeri <ImageIcon size={20} />
          </a>
        </div>
      </div>
      
      <div className="hero-bottom-gradient"></div>
    </section>
  );
};

export default Hero;
