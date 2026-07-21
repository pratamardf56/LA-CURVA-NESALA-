import React, { useState, useEffect } from 'react';
import { MapPin, Calendar, Clock, ChevronRight } from 'lucide-react';
import './MatchSchedule.css';

const MatchSchedule = () => {
  const matchDate = new Date('2026-10-14T15:30:00+07:00').getTime();
  
  const [timeLeft, setTimeLeft] = useState({
    days: 0, hours: 0, minutes: 0, seconds: 0
  });
  const [matchStatus, setMatchStatus] = useState('upcoming'); // 'upcoming', 'ongoing', 'finished'

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = matchDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
        setMatchStatus('upcoming');
      } else {
        // If passed, check if within 2 hours (7200000 ms)
        if (difference > -7200000) {
          setMatchStatus('ongoing');
        } else {
          setMatchStatus('finished');
        }
      }
    };

    calculateTimeLeft(); // Initial call
    const timer = setInterval(calculateTimeLeft, 1000);
    
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="section match-section" id="jadwal">
      <div className="container">
        <h2 className="section-title">
          <span className="text-gradient">Jadwal</span> Pertandingan Terdekat
        </h2>
        <p className="section-subtitle">
          Dukung tim kebanggaan kita langsung di tribun. Jangan biarkan mereka berjuang sendirian!
        </p>

        <div className="match-card">
          <div className="match-teams">
            <div className="team home-team">
              <div className="team-logo home-logo">
                <span className="logo-placeholder">LCN</span>
              </div>
              <h3 className="team-name">SMKN 1 LEMAHSUGIH</h3>
            </div>
            
            <div className="match-vs">
              <span>VS</span>
            </div>
            
            <div className="team away-team">
              <div className="team-logo away-logo">
                <span className="logo-placeholder">SM</span>
              </div>
              <h3 className="team-name">SMA MERDEKA</h3>
            </div>
          </div>

          <div className="match-info">
            <div className="info-item">
              <Calendar size={20} className="text-blue" />
              <span>minggu, 14 Oktober 2026</span>
            </div>
            <div className="info-item">
              <Clock size={20} className="text-gold" />
              <span>15:30 WIB</span>
            </div>
            <div className="info-item">
              <MapPin size={20} className="text-blue" />
              <span>Stadion Utama NESALA</span>
            </div>
          </div>

          {matchStatus === 'upcoming' ? (
            <div className="match-countdown">
              <div className="countdown-item">
                <span className="countdown-value">{String(timeLeft.days).padStart(2, '0')}</span>
                <span className="countdown-label">Hari</span>
              </div>
              <div className="countdown-item">
                <span className="countdown-value">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="countdown-label">Jam</span>
              </div>
              <div className="countdown-item">
                <span className="countdown-value">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="countdown-label">Menit</span>
              </div>
              <div className="countdown-item">
                <span className="countdown-value text-gold">{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="countdown-label">Detik</span>
              </div>
            </div>
          ) : (
            <div className="match-status-message" style={{ textAlign: 'center', marginBottom: '40px', padding: '20px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '12px' }}>
              <h3 style={{ color: matchStatus === 'ongoing' ? 'var(--color-accent-gold)' : 'var(--color-text-muted)', fontSize: '1.5rem', margin: 0 }}>
                {matchStatus === 'ongoing' ? '🔥 Pertandingan Sedang Berlangsung 🔥' : 'Pertandingan Telah Selesai'}
              </h3>
            </div>
          )}

          <div className="match-action">
            <button className="btn btn-primary">
              Detail Pertandingan <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MatchSchedule;
