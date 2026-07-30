import React, { useState, useRef, useEffect } from 'react';
import { ShoppingCart, Eye, X, Star } from 'lucide-react';
import { MERCHANDISE_DATA } from '../data/siteData';
import './Merchandise.css';

const Merchandise = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeThumbnailIndex, setActiveThumbnailIndex] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(1);
  const imgContainerRef = useRef(null);

  const handleOpenDetail = (product) => {
    setSelectedProduct(product);
    setActiveThumbnailIndex(0);
    setZoomLevel(1);
    document.body.style.overflow = 'hidden';
  };

  const handleCloseDetail = () => {
    setSelectedProduct(null);
    document.body.style.overflow = 'auto';
  };

  const handleWheel = (e) => {
    if (e.deltaY < 0) {
      setZoomLevel(prev => Math.min(prev + 0.2, 3));
    } else {
      setZoomLevel(prev => Math.max(prev - 0.2, 1));
    }
  };

  useEffect(() => {
    if (selectedProduct) {
      const handleKey = (e) => { if (e.key === 'Escape') handleCloseDetail(); };
      window.addEventListener('keydown', handleKey);
      return () => window.removeEventListener('keydown', handleKey);
    }
  }, [selectedProduct]);

  return (
    <section className="section merch-section" id="merch">
      <div className="container">
        <div className="section-header-centered">
          <div className="section-eyebrow gold">Official Store</div>
          <h2 className="section-title">
            Merchandise <span className="text-gradient-gold">Resmi</span>
          </h2>
          <p className="section-subtitle">
            Dukung kreativitas suporter dengan merchandise resmi La Curva Nesala.
            100% keuntungan untuk dana koreografi.
          </p>
        </div>

        <div className="merch-grid">
          {MERCHANDISE_DATA.map(product => (
            <div className="merch-card" key={product.id}>
              {/* Badge */}
              {product.badge && (
                <span className="merch-badge">{product.badge}</span>
              )}

              {/* Image */}
              <div className="merch-img-wrapper">
                <img src={product.image} alt={product.name} className="merch-img" loading="lazy" />
                <div className="merch-img-overlay">
                  <button
                    className="merch-quick-view"
                    onClick={() => handleOpenDetail(product)}
                  >
                    <Eye size={16} />
                    <span>Quick View</span>
                  </button>
                </div>
              </div>

              {/* Info */}
              <div className="merch-info">
                <div className="merch-stars">
                  {[1,2,3,4,5].map(s => <Star key={s} size={12} fill="currentColor" />)}
                </div>
                <h3 className="merch-name">{product.name}</h3>
                <p className="merch-price">{product.price}</p>
                <div className="merch-actions">
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => handleOpenDetail(product)}
                  >
                    Detail
                  </button>
                  <button className="btn btn-gold btn-sm">
                    <ShoppingCart size={15} />
                    Beli
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Detail — functionality preserved */}
      {selectedProduct && (
        <div className="merch-modal-overlay" onClick={handleCloseDetail}>
          <div className="merch-modal-content" onClick={e => e.stopPropagation()}>
            <button className="merch-modal-close" onClick={handleCloseDetail} aria-label="Tutup">
              <X size={22} />
            </button>

            <div className="merch-modal-grid">
              <div className="merch-modal-image-section">
                <div
                  className="merch-modal-main-image-container"
                  ref={imgContainerRef}
                  onWheel={handleWheel}
                >
                  <img
                    src={selectedProduct.thumbnails[activeThumbnailIndex]}
                    alt={selectedProduct.name}
                    className="merch-modal-main-image"
                    style={{ transform: `scale(${zoomLevel})` }}
                  />
                  <div className="zoom-hint">Scroll untuk Zoom</div>
                </div>
                <div className="merch-modal-thumbnails">
                  {selectedProduct.thumbnails.map((thumb, idx) => (
                    <div
                      key={idx}
                      className={`merch-modal-thumbnail ${idx === activeThumbnailIndex ? 'active' : ''}`}
                      onClick={() => { setActiveThumbnailIndex(idx); setZoomLevel(1); }}
                    >
                      <img src={thumb} alt={`Thumbnail ${idx + 1}`} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="merch-modal-info">
                <div className="merch-modal-stars">
                  {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="currentColor" />)}
                  <span>5.0</span>
                </div>
                <h2 className="merch-modal-title">{selectedProduct.name}</h2>
                <p className="merch-modal-price">{selectedProduct.price}</p>
                <p className="merch-modal-desc">
                  Merchandise resmi LA-CURVA NESALA. Kualitas premium, nyaman dipakai
                  untuk mendukung tim kebanggaan di tribun maupun gaya sehari-hari.
                  Setiap pembelian berkontribusi langsung untuk dana koreografi.
                </p>
                <button className="btn btn-gold btn-lg" style={{ width: '100%', marginTop: '24px' }}>
                  <ShoppingCart size={20} />
                  Tambah ke Keranjang
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Merchandise;
