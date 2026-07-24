import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import MatchSchedule from './components/MatchSchedule';
import News from './components/News';
import Gallery from './components/Gallery';
import Chant from './components/Chant';
import Merchandise from './components/Merchandise';
import VisionMission from './components/VisionMission';
import CTA from './components/CTA';
import Footer from './components/Footer';
import { IMAGES } from './data/siteData';

function App() {
  return (
    <>
      <div 
        className="global-background" 
        style={{ backgroundImage: `url(${IMAGES.heroBackground})` }}
      >
        <div className="global-background-overlay"></div>
      </div>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <MatchSchedule />
        <News />
        <Gallery />
        <Chant />
        <Merchandise />
        <VisionMission />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

export default App;
