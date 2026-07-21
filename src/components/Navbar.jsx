import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Tentang Kami', href: '#tentang' },
    { name: 'Struktur Organisasi', href: '#struktur' },
    { name: 'Jadwal', href: '#jadwal' },
    { name: 'Galeri', href: '#galeri' },
    { name: 'Chant', href: '#chant' },
    { name: 'Berita', href: '#berita' },
    { name: 'Merchandise', href: '#merch' },
    { name: 'Kontak', href: '#kontak' },
  ];

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <a href="#" className="logo">
          <span className="logo-text">LA-CURVA<span className="text-blue"> NESALA</span></span>
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <ul className="nav-list">
            {navLinks.map((link, index) => (
              <li key={index}>
                <a href={link.href} className="nav-link">{link.name}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <a href="https://instagram.com/la-curvanesala" target="_blank" rel="noopener noreferrer" className="btn btn-primary d-none-mobile">
            Gabung Sekarang
          </a>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-list">
          {navLinks.map((link, index) => (
            <li key={index}>
              <a 
                href={link.href} 
                className="mobile-nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            </li>
          ))}
          <li>
            <a href="https://instagram.com/la-curvanesala" target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full mt-4" style={{ display: 'inline-flex' }}>
              Gabung Sekarang
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
