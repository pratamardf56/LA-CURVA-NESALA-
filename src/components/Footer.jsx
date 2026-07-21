import React from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer" id="kontak">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col brand-col">
            <h2 className="footer-logo">
              LA-CURVA<span className="text-blue"> NESALA</span>
            </h2>
            <p className="footer-desc">
              Organisasi suporter resmi SMK NESALA. Mendukung dengan kreativitas, sportivitas, dan kebanggaan tanpa batas.
            </p>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              {/* Using a simple custom SVG for TikTok since Lucide might not have the exact brand icon in some versions, 
                  but we can use standard Lucide if available. Or just use text/other icons */}
              <a href="#" className="social-link" aria-label="TikTok">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
                </svg>
              </a>
            </div>
          </div>
          
          <div className="footer-col">
            <h3 className="footer-heading">Menu Cepat</h3>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#tentang">Tentang Kami</a></li>
              <li><a href="#jadwal">Jadwal Pertandingan</a></li>
              <li><a href="#galeri">Galeri</a></li>
              <li><a href="#chant">Chant</a></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h3 className="footer-heading">Merchandise</h3>
            <ul className="footer-links">
              <li><a href="#merch">Kaos Suporter</a></li>
              <li><a href="#merch">Hoodie</a></li>
              <li><a href="#merch">Syal</a></li>
              <li><a href="#merch">Aksesoris</a></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h3 className="footer-heading">Kontak & Lokasi</h3>
            <ul className="footer-contact">
              <li>
                <MapPin size={18} className="text-blue" />
                <span>Jalan Raya Padarek Kecamatan Lemahsugih, Majalengka 45465</span>
              </li>
              <li>
                <Mail size={18} className="text-blue" />
                <span>info@lacurvanesala.com</span>
              </li>
              <li>
                <Phone size={18} className="text-blue" />
                <span>+62 815-4696-4496</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} LA-CURVA NESALA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
