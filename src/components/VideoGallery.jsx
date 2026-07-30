import React from 'react';
import { ExternalLink, Play } from 'lucide-react';
import './VideoGallery.css';

const videos = [
  {
    id: 1,
    title: 'Chant — Strength in Unity',
    desc: 'Chant perdana La Curva Nesala yang membakar semangat tribun.',
    link: 'https://vt.tiktok.com/ZS6rCDfEB/',
    bg: 'https://images.unsplash.com/photo-1508344928928-7165b67de128?q=80&w=800&auto=format&fit=crop',
    views: '1.2K',
  },
  {
    id: 2,
    title: 'Chant — Curva Nesala',
    desc: 'Chant ritmis yang selalu menggema di setiap pertandingan.',
    link: 'https://vt.tiktok.com/ZS6rC6jbJ/',
    bg: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=800&auto=format&fit=crop',
    views: '980',
  },
  {
    id: 3,
    title: 'Chant — Digdaya Nesala',
    desc: 'Lagu penyemangat penuh emosi dari para suporter setia.',
    link: 'https://vt.tiktok.com/ZSDS3nELr/',
    bg: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=800&auto=format&fit=crop',
    views: '2.4K',
  },
];

const VideoGallery = () => {
  return (
    <section className="section video-gallery-section" id="video">
      <div className="container">
        <div className="section-header-centered">
          <div className="section-eyebrow">Konten Kami</div>
          <h2 className="section-title">
            Galeri <span className="text-gradient-blue">Video</span>
          </h2>
          <p className="section-subtitle">
            Saksikan aksi nyata La Curva Nesala di TikTok —
            dari tribun langsung ke layarmu.
          </p>
        </div>

        <div className="video-grid">
          {videos.map(video => (
            <a
              key={video.id}
              href={video.link}
              target="_blank"
              rel="noopener noreferrer"
              className="video-card"
            >
              {/* Thumbnail */}
              <div className="video-thumb">
                <div
                  className="video-thumb-bg"
                  style={{ backgroundImage: `url(${video.bg})` }}
                />
                <div className="video-thumb-overlay" />
                <div className="video-play-btn">
                  <Play size={28} fill="currentColor" />
                </div>
                <div className="video-views">
                  <span>{video.views} views</span>
                </div>
              </div>

              {/* Info */}
              <div className="video-info">
                <h3 className="video-title">{video.title}</h3>
                <p className="video-desc">{video.desc}</p>
                <div className="video-link-label">
                  <ExternalLink size={13} />
                  <span>Tonton di TikTok</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoGallery;
