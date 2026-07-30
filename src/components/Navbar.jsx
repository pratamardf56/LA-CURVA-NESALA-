import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { IMAGES } from '../data/siteData';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Tentang', href: '#tentang' },
    { name: 'Sejarah', href: '#sejarah' },
    { name: 'Galeri', href: '#galeri' },
    { name: 'Chant', href: '#chant' },
    { name: 'Merchandise', href: '#merch' },
    { name: 'Berita', href: '#berita' },
    { name: 'Kontak', href: '#kontak' },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className={`navbar ${isScrolled ? 'scrolled' : ''} ${mobileMenuOpen ? 'menu-open' : ''}`}>
        <div className="container navbar-container">
          {/* Logo */}
          <a href="#home" className="navbar-logo" onClick={handleLinkClick}>
            <img
              src={IMAGES.logoShield}
              alt="La Curva Nesala Logo"
              className="navbar-logo-img"
            />
            <div className="navbar-logo-text">
              <span className="navbar-logo-name">LA-CURVA</span>
              <span className="navbar-logo-sub">NESALA</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="desktop-nav" aria-label="Main Navigation">
            <ul className="nav-list">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="nav-link">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Desktop CTA */}
          <div className="navbar-cta desktop-only">
            <a
              href="https://instagram.com/la_curvanesala"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              Gabung Sekarang
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileMenuOpen}
          >
            <span className={`hamburger-line ${mobileMenuOpen ? 'open' : ''}`}></span>
            <span className={`hamburger-line ${mobileMenuOpen ? 'open' : ''}`}></span>
            <span className={`hamburger-line ${mobileMenuOpen ? 'open' : ''}`}></span>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-overlay ${mobileMenuOpen ? 'open' : ''}`} aria-hidden={!mobileMenuOpen}>
        <div className="mobile-overlay-inner">
          <div className="mobile-overlay-header">
            <img src={IMAGES.logoShield} alt="Logo" className="mobile-logo-img" />
            <button
              className="mobile-close-btn"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Tutup menu"
            >
              <X size={28} />
            </button>
          </div>

          <nav className="mobile-nav" aria-label="Mobile Navigation">
            <ul className="mobile-nav-list">
              {navLinks.map((link, index) => (
                <li
                  key={index}
                  className="mobile-nav-item"
                  style={{ transitionDelay: `${index * 0.05}s` }}
                >
                  <a
                    href={link.href}
                    className="mobile-nav-link"
                    onClick={handleLinkClick}
                  >
                    <span className="mobile-nav-num">0{index + 1}</span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mobile-overlay-footer">
            <a
              href="https://instagram.com/la_curvanesala"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary w-full"
              onClick={handleLinkClick}
            >
              Gabung Sekarang
            </a>
            <p className="mobile-tagline">One School. One Pride. Endless Unity.</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
