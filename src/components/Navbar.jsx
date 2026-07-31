import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, Menu, X, ChevronDown } from 'lucide-react';
import { IMAGES } from '../data/siteData';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll while the menu drawer is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  // Close drawer / search on Escape
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const menuSections = [
    { name: 'Home', href: '#home' },
    {
      name: 'Media',
      key: 'media',
      children: [
        { name: 'Berita', href: '#berita' },
        { name: 'Galeri', href: '#galeri' },
        { name: 'Video', href: '#video' },
      ],
    },
    {
      name: 'Tentang Kami',
      key: 'tentang',
      children: [
        { name: 'Sejarah', href: '#sejarah' },
        { name: 'Visi & Misi', href: '#visi' },
        { name: 'Kontak', href: '#kontak' },
      ],
    },
    { name: 'Toko', href: '#merch' },
  ];

  const closeMenu = () => {
    setMenuOpen(false);
    setOpenSubmenu(null);
  };

  return (
    <>
      <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        {/* Top Bar */}
        <div className="top-bar">
          <div className="container top-bar-container">
            <span className="top-bar-text">Website Resmi La-Curva Nesala</span>
          </div>
        </div>

        {/* Main Nav Row */}
        <div className="container navbar-container">
          {/* Logo + Name */}
          <a href="#home" className="navbar-logo" onClick={() => setSearchOpen(false)}>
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

          {/* Right Actions: Search, Store, Menu */}
          <div className="navbar-actions">
            <button
              className="nav-icon-btn"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label={searchOpen ? 'Tutup pencarian' : 'Cari'}
              aria-expanded={searchOpen}
            >
              <Search size={20} />
            </button>
            <a href="#merch" className="nav-icon-btn" aria-label="Toko" onClick={() => setSearchOpen(false)}>
              <ShoppingBag size={20} />
            </a>
            <button
              className="nav-icon-btn nav-menu-btn"
              onClick={() => setMenuOpen(true)}
              aria-label="Buka menu"
              aria-expanded={menuOpen}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className={`navbar-search-bar ${searchOpen ? 'open' : ''}`}>
          {searchOpen && (
            <div className="container navbar-search-inner">
              <input
                type="text"
                className="navbar-search-input"
                placeholder="Cari di website..."
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === 'Enter') setSearchOpen(false);
                }}
              />
              <button
                className="navbar-search-close"
                onClick={() => setSearchOpen(false)}
                aria-label="Tutup pencarian"
              >
                <X size={18} />
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Menu Drawer Overlay */}
      <div
        className={`offcanvas-overlay ${menuOpen ? 'open' : ''}`}
        onClick={closeMenu}
        aria-hidden={!menuOpen}
      />

      {/* Off-canvas Menu */}
      <aside className={`offcanvas-menu ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        <div className="offcanvas-header">
          <img src={IMAGES.logoShield} alt="La Curva Nesala Logo" className="offcanvas-logo-img" />
          <button className="offcanvas-close" onClick={closeMenu} aria-label="Tutup menu">
            <X size={24} />
          </button>
        </div>

        <nav className="offcanvas-nav" aria-label="Menu Utama">
          <ul className="offcanvas-nav-list">
            {menuSections.map((item) =>
              item.children ? (
                <li
                  key={item.key}
                  className={`offcanvas-item has-submenu ${openSubmenu === item.key ? 'open' : ''}`}
                >
                  <button
                    className="offcanvas-link"
                    onClick={() => setOpenSubmenu(openSubmenu === item.key ? null : item.key)}
                    aria-haspopup="true"
                    aria-expanded={openSubmenu === item.key}
                  >
                    {item.name}
                    <ChevronDown size={18} className="offcanvas-caret" />
                  </button>
                  <div className="offcanvas-submenu">
                    <ul className="offcanvas-submenu-list">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <a href={child.href} className="offcanvas-sublink" onClick={closeMenu}>
                            {child.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={item.name} className="offcanvas-item">
                  <a href={item.href} className="offcanvas-link" onClick={closeMenu}>
                    {item.name}
                  </a>
                </li>
              )
            )}
          </ul>
        </nav>

        <div className="offcanvas-footer">
          <a
            href="https://instagram.com/la_curvanesala"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary w-full"
            onClick={closeMenu}
          >
            Gabung Sekarang
          </a>
          <p className="offcanvas-tagline">One School. One Pride. Endless Unity.</p>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
