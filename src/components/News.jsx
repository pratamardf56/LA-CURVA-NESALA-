import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import { NEWS_DATA } from '../data/siteData';
import './News.css';

const News = () => {
  return (
    <section className="section news-section" id="berita">
      <div className="container">
        <h2 className="section-title">
          Berita <span className="text-gradient">Terbaru</span>
        </h2>
        
        <div className="grid-3">
          {NEWS_DATA.map(item => (
            <div className="news-card card" key={item.id}>
              <div className="news-image-wrapper">
                <img src={item.image} alt={item.title} className="news-image" />
                <div className="news-date">
                  <Calendar size={14} />
                  <span>{item.date}</span>
                </div>
              </div>
              <div className="news-content">
                <h3 className="news-title">{item.title}</h3>
                <p className="news-excerpt">{item.excerpt}</p>
                <button className="news-read-more">
                  Baca Selengkapnya <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;
