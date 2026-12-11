import React, { Component } from 'react';
import SmoothScroll from './components/SmoothScroll';
import IntroScreen from './components/intro/IntroScreen';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Marquee from './components/sections/Marquee';
import About from './components/sections/About';
import Services from './components/sections/Services';
import Gallery from './components/sections/Gallery';
import Reviews from './components/sections/Reviews';
import Contact from './components/sections/Contact';
import WhatsAppButton from './components/ui/WhatsAppButton';

class ErrorBoundary extends Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#080808] text-[var(--cream)] p-8 text-center">
          <div>
            <p className="font-display text-3xl metallic">SOMNATH SALON & SPA</p>
            <p className="text-[var(--muted)] mt-3">Something went wrong. Please refresh the page.</p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [introVisible, setIntroVisible] = React.useState(() => {
    try { return sessionStorage.getItem('sss_intro_seen') !== '1'; } catch (e) { return true; }
  });

  const replayIntro = () => {
    try { sessionStorage.removeItem('sss_intro_seen'); } catch (e) { /* noop */ }
    window.location.reload();
  };

  return (
    <ErrorBoundary>
      <SmoothScroll />
      <div className="grain-overlay" aria-hidden="true" />
      {introVisible && <IntroScreen onExit={() => setIntroVisible(false)} />}
      <div style={{ visibility: introVisible ? 'hidden' : 'visible' }} aria-hidden={introVisible}>
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <About />
          <Services />
          <Gallery />
          <Reviews />
          <Contact />
        </main>
        <Footer onReplayIntro={replayIntro} />
        <WhatsAppButton />
      </div>
    </ErrorBoundary>
  );
}
