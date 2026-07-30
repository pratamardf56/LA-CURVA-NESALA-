import React, { useState } from 'react';
import { ExternalLink, ChevronDown } from 'lucide-react';
import './Chant.css';

const chants = [
  {
    title: 'Chant 1 — STRENGTH IN UNITY',
    lyrics: [
      'Kami datang lagi',
      'Kami siap berjuang lagi',
      'Kau terus berlari',
      'Hingga menang hari ini',
      'Satu jiwa satu hati',
      'Kami datang tunai janji',
      'Satu nama bawa hati',
      'Nesalaku harga mati',
      '—',
      'Forza Curva',
      'Nesala Ale',
      'Nesalaku sampai mati',
      'Forza Curva',
      'Nesala Ale',
      'Nesala selamanya',
    ],
    link: 'https://vt.tiktok.com/ZS6rCDfEB/',
    num: '01',
  },
  {
    title: 'Chant 2 — CURVA NESALA',
    lyrics: [
      'La la la la la la la la...',
      'Sya la la la la la la la...',
      'Oooo... Oooo... Oooo...',
      'CURVA NESALA',
      '—',
      'La la la la la la la la...',
      'Sya la la la la la la la...',
      'Oooo... Oooo... Oooo...',
      'CURVA NESALA',
    ],
    link: 'https://vt.tiktok.com/ZS6rC6jbJ/',
    num: '02',
  },
  {
    title: 'Chant 3 — DIGDAYA NESALA',
    lyrics: [
      'Amarah senyum',
      'Dan air mata',
      'Ku korbankan seluruh jiwa dan raga',
      'Lantunan doa terus menggema',
      'Digdaya oh NESALA',
      '—',
      'Terkam lawanmu',
      'Libas musuhmu',
      'Asa kami di nadimu',
      'Ooooo... Ooooo...',
    ],
    link: 'https://vt.tiktok.com/ZSDS3nELr/',
    num: '03',
  },
];

const Chant = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(prev => prev === index ? null : index);
  };

  return (
    <section className="section chant-section" id="chant">
      <div className="container">
        <div className="section-header-centered">
          <div className="section-eyebrow">Suara Kami</div>
          <h2 className="section-title">
            Chant <span className="text-gradient-blue">Supporter</span>
          </h2>
          <p className="section-subtitle">
            Setiap lirik adalah denyut jantung tribun. Hafal chant-nya,
            nyanyikan bersama, jadikan suaramu senjata.
          </p>
        </div>

        <div className="chant-list">
          {chants.map((chant, index) => (
            <div
              key={index}
              className={`chant-item ${openIndex === index ? 'open' : ''}`}
            >
              {/* Header / Toggle */}
              <button
                className="chant-header"
                onClick={() => toggle(index)}
                aria-expanded={openIndex === index}
              >
                <div className="chant-header-left">
                  <span className="chant-num">{chant.num}</span>
                  <span className="chant-title">{chant.title}</span>
                </div>
                <ChevronDown size={20} className="chant-chevron" />
              </button>

              {/* Expandable Body */}
              <div className="chant-body">
                <div className="chant-body-inner">
                  <div className="chant-lyrics-grid">
                    {chant.lyrics.map((line, i) =>
                      line === '—' ? (
                        <div key={i} className="chant-divider-line" />
                      ) : (
                        <p key={i} className="chant-lyric-line">{line}</p>
                      )
                    )}
                  </div>

                  <div className="chant-footer">
                    <a
                      href={chant.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm chant-tiktok-btn"
                    >
                      <ExternalLink size={15} />
                      Lihat di TikTok
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Chant;