import React, { useEffect, useState, useRef } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { IMAGES } from '../data/siteData';
import './Hero.css';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const intervalRef = useRef(null);

  const slides = IMAGES.heroSlides;

  // Auto-slide
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(intervalRef.current);
  }, [slides.length]);

  // Parallax scroll
  useEffect(() => {
    const handleScroll = () => setOffsetY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Entrance animation
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  const handleSlideChange = (idx) => {
    setCurrentSlide(idx);
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 5000);
  };

  return (
    <section className="hero" id="home">
      {/* Background Slider */}
      <div className="hero-slides" style={{ transform: `translateY(${offsetY * 0.4}px)` }}>
        {slides.map((src, idx) => (
          <div
            key={idx}
            className={`hero-slide ${idx === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${src})` }}
          />
        ))}
      </div>

      {/* Overlays */}
      <div className="hero-overlay-gradient" />
      <div className="hero-overlay-noise" />

      {/* Content */}
      <div className="container hero-content">
        <div className={`hero-text-block ${loaded ? 'loaded' : ''}`}>
          {/* Eyebrow */}
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-line" />
            <span>Official Supporter SMKN 1 Lemahsugih</span>
            <span className="hero-eyebrow-line" />
          </div>

          {/* Main Title */}
          <h1 className="hero-title">
            <span className="hero-title-line hero-title-white">ONE SCHOOL</span>
            <span className="hero-title-line hero-title-accent">ONE PRIDE</span>
          </h1>

          {/* Subtitle */}
          <p className="hero-subtitle">
            One School. Many Dreams. Endless Unity —<br />
            <strong>LA-CURVA NESALA</strong> hadir untuk menginspirasi.
          </p>

          {/* Actions */}
          <div className="hero-actions">
            <a
              href="https://instagram.com/la_curvanesala"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-lg hero-btn-primary"
            >
              Gabung Sekarang <ArrowRight size={20} />
            </a>
            <a href="#galeri" className="btn btn-outline btn-lg hero-btn-outline">
              Lihat Galeri
            </a>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="hero-indicators">
        {slides.map((_, idx) => (
          <button
            key={idx}
            className={`hero-indicator ${idx === currentSlide ? 'active' : ''}`}
            onClick={() => handleSlideChange(idx)}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <a href="#tentang" className="hero-scroll-indicator" aria-label="Scroll ke bawah">
        <span className="hero-scroll-text">SCROLL</span>
        <ChevronDown size={22} className="hero-scroll-icon" />
      </a>

      {/* Bottom Gradient */}
      <div className="hero-bottom-gradient" />
    </section>
  );
};

export default Hero;
