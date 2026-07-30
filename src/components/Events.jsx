import React from 'react';
import { CalendarDays, MapPin } from 'lucide-react';
import { EVENT_DATA } from '../data/siteData';
import './Events.css';

const Events = () => {
  return (
    <section className="section events-section" id="event">
      <div className="container">
        <div className="section-header-centered">
          <div className="section-eyebrow">Kalender Kami</div>
          <h2 className="section-title">
            Event <span className="text-gradient-blue">Sekolah</span>
          </h2>
          <p className="section-subtitle">
            Jadwal kegiatan dan event La Curva Nesala bersama
            keluarga besar SMKN 1 Lemahsugih.
          </p>
        </div>

        {/* Horizontal Scroll Row */}
        <div className="events-scroll-wrapper">
          <div className="events-row">
            {EVENT_DATA.map(event => (
              <div key={event.id} className="event-card">
                {/* Image */}
                <div className="event-img-wrapper">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="event-img"
                    loading="lazy"
                  />
                  <div className="event-img-overlay" />
                  <span className={`event-status-badge ${event.status}`}>
                    {event.status === 'upcoming' ? 'Upcoming' : 'Selesai'}
                  </span>
                </div>

                {/* Info */}
                <div className="event-info">
                  <h3 className="event-title">{event.title}</h3>
                  <div className="event-meta">
                    <div className="event-meta-item">
                      <CalendarDays size={14} />
                      <span>{event.date}</span>
                    </div>
                    <div className="event-meta-item">
                      <MapPin size={14} />
                      <span>{event.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;
