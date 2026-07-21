import React from 'react';
import { Users, Flag, Trophy, Calendar } from 'lucide-react';
import './Stats.css';

const Stats = () => {
  const statItems = [
    {
      icon: <Users size={32} />,
      value: '350+',
      label: 'Anggota Aktif',
      color: 'blue'
    },
    {
      icon: <Flag size={32} />,
      value: '5+',
      label: 'Koreografi',
      color: 'gold'
    },
    {
      icon: <Trophy size={32} />,
      value: '120+',
      label: 'Pertandingan',
      color: 'blue'
    },
    {
      icon: <Calendar size={32} />,
      value: '28 September 2025',
      label: 'Didirikan',
      color: 'gold'
    }
  ];

  return (
    <section className="section stats-section" id="tentang">
      <div className="container">
        <div className="grid-4 stats-grid">
          {statItems.map((stat, index) => (
            <div className="stat-card card" key={index}>
              <div className={`stat-icon icon-${stat.color}`}>
                {stat.icon}
              </div>
              <h3 className="stat-value">{stat.value}</h3>
              <p className="stat-label">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
