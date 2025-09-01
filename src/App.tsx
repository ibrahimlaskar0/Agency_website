import React from 'react';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import MotionWorkSection from './components/MotionWorkSection';
import SaasSection from './components/SaasSection';
import MarketingSection from './components/MarketingSection';
import VisionSection from './components/VisionSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ThemeToggle from './components/ThemeToggle';
import CursorEffect from './components/CursorEffect';

function App() {
  return (
    <div className="min-h-screen transition-colors duration-500 relative">
      <CursorEffect />
      <div className="relative z-10">
        <ThemeToggle />
        <HeroSection />
        <AboutSection />
        <MotionWorkSection />
        <div id="saas-projects">
          <SaasSection />
        </div>
        <MarketingSection />
        <VisionSection />
        <ContactSection />
        <Footer />
      </div>
    </div>
  );
}

export default App;