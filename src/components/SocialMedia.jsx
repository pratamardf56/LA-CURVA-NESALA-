import React from 'react';
import { Instagram, ExternalLink } from 'lucide-react';
import './SocialMedia.css';

const SocialMedia = () => {
  const posts = [
    { id: 1, img: 'https://images.unsplash.com/photo-1508344928928-7165b67de128?q=80&w=400', likes: '128', caption: 'Koreografi terbaru kami 🔥 #LaCurvaNesala' },
    { id: 2, img: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=400', likes: '94', caption: 'Away days bersama 300 suporter! #NesalaForever' },
    { id: 3, img: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=400', likes: '211', caption: 'Semangat tak pernah padam 💙 #ForzaCurva' },
    { id: 4, img: 'https://images.unsplash.com/photo-1574629810360-7efbb1925713?q=80&w=400', likes: '76', caption: 'Rekrutmen angkatan baru dibuka! #SMKN1Lemahsugih' },
  ];

  return (
    <section className="section social-section" id="sosial">
      <div className="container">
        <div className="social-grid">
          {/* Left: Info */}
          <div className="social-info-col">
            <div className="section-eyebrow reveal">Ikuti Kami</div>
            <h2 className="section-title reveal">
              Media <span className="text-gradient-blue">Sosial</span>
            </h2>
            <p className="social-desc reveal">
              Ikuti perkembangan terbaru La Curva Nesala di media sosial.
              Konten eksklusif, behind the scenes, dan momen-momen terbaik
              hanya untuk kamu.
            </p>

            <div className="social-links-stack">
              <a
                href="https://instagram.com/la_curvanesala"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link-card"
              >
                <div className="social-link-icon instagram-icon">
                  <Instagram size={22} />
                </div>
                <div className="social-link-info">
                  <span className="social-platform">Instagram</span>
                  <span className="social-handle">@la_curvanesala</span>
                </div>
                <ExternalLink size={16} className="social-arrow" />
              </a>

              <a
                href="https://www.tiktok.com/@la_curvanesala"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link-card"
              >
                <div className="social-link-icon tiktok-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
                  </svg>
                </div>
                <div className="social-link-info">
                  <span className="social-platform">TikTok</span>
                  <span className="social-handle">@la_curvanesala</span>
                </div>
                <ExternalLink size={16} className="social-arrow" />
              </a>
            </div>
          </div>

          {/* Right: Instagram Grid Preview */}
          <div className="social-posts-col">
            <div className="social-posts-grid">
              {posts.map(post => (
                <a
                  key={post.id}
                  href="https://instagram.com/la_curvanesala"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-post"
                >
                  <img src={post.img} alt={post.caption} className="social-post-img" loading="lazy" />
                  <div className="social-post-overlay">
                    <span className="social-post-likes">❤ {post.likes}</span>
                  </div>
                </a>
              ))}
            </div>
            <a
              href="https://instagram.com/la_curvanesala"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline social-ig-btn"
            >
              <Instagram size={18} />
              Lihat Semua Postingan
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialMedia;
