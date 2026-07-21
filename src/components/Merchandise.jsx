import React, { useState, useRef, useEffect } from 'react';
import { ShoppingCart, Eye, X } from 'lucide-react';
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
      setZoomLevel(prev => Math.min(prev + 0.2, 3)); // Max zoom 3x
    } else {
      setZoomLevel(prev => Math.max(prev - 0.2, 1)); // Min zoom 1x
    }
  };

  useEffect(() => {
    const handleTouchMove = (e) => {
      // Basic pinch zoom prevention on mobile for the whole page, handled by CSS usually.
      // Custom pinch zoom logic can be complex, but simplified here by restricting zoom on touch devices natively via CSS or using wheel for desktop.
    };
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    return () => window.removeEventListener('touchmove', handleTouchMove);
  }, []);

  return (
    <section className="section merch-section" id="merch">
      <div className="container">
        <h2 className="section-title">
          Official <span className="text-gradient">Merchandise</span>
        </h2>
        <p className="section-subtitle">
          Dukung kreativitas suporter dengan membeli merchandise resmi kami. 100% keuntungan untuk koreografi.
        </p>

        <div className="merch-scroll">
          {MERCHANDISE_DATA.map(product => (
            <div className="merch-card" key={product.id}>
              <div className="merch-img-wrapper">
                <img src={product.image} alt={product.name} className="merch-img" />
              </div>
              <div className="merch-info">
                <h3 className="merch-name">{product.name}</h3>
                <p className="merch-price">{product.price}</p>
                <div className="merch-actions">
                  <button className="btn btn-outline btn-sm" onClick={() => handleOpenDetail(product)}>
                    <Eye size={16} /> Detail
                  </button>
                  <button className="btn btn-primary btn-sm">
                    <ShoppingCart size={16} /> Beli
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="merch-modal-overlay" onClick={handleCloseDetail}>
          <div className="merch-modal-content" onClick={e => e.stopPropagation()}>
            <button className="merch-modal-close" onClick={handleCloseDetail}>
              <X size={24} />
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
                  <div className="zoom-hint">Scroll/Pinch untuk Zoom</div>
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
                <h2 className="merch-modal-title">{selectedProduct.name}</h2>
                <p className="merch-modal-price">{selectedProduct.price}</p>
                <p className="merch-modal-desc">
                  Merchandise resmi LA-CURVA NESALA. Kualitas premium, nyaman dipakai untuk mendukung tim kebanggaan di tribun maupun untuk gaya sehari-hari. 
                  Dengan membeli produk ini, kamu telah berkontribusi langsung untuk dana koreografi dan kegiatan suporter.
                </p>
                
                <button className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '24px' }}>
                  <ShoppingCart size={20} /> Tambah ke Keranjang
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
