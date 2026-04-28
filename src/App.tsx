import { useState, useCallback, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import RobloxRain from './components/RobloxRain';

// ============================================================
// APP — Composant racine
// Portfolio de JojoLeGeek_YT — Builder Roblox Expert
// ============================================================

export default function App() {
  const [robloxRainActive, setRobloxRainActive] = useState(false);

  // Scroll fluide vers une section
  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Déclencher l'effet pluie Roblox
  const handleRobloxRain = useCallback(() => {
    if (!robloxRainActive) {
      setRobloxRainActive(true);
    }
  }, [robloxRainActive]);

  const handleRainDone = useCallback(() => {
    setRobloxRainActive(false);
  }, []);

  // Observer d'intersection pour les animations reveal au scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -50px 0px' }
    );

    // On observe avec un léger délai pour laisser le DOM se construire
    const timer = setTimeout(() => {
      document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    }, 100);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      {/* Navigation fixe */}
      <Navbar onNavClick={scrollToSection} />

      {/* Section Hero */}
      <Hero onScrollTo={scrollToSection} onRobloxRain={handleRobloxRain} />

      {/* Séparateur décoratif */}
      <div style={{
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(200,168,75,0.3), rgba(0,212,255,0.3), transparent)',
      }} />

      {/* Section À propos & Compétences */}
      <About />

      {/* Séparateur décoratif */}
      <div style={{
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.2), rgba(200,168,75,0.2), transparent)',
      }} />

      {/* Section Projets / Galerie */}
      <Projects />

      {/* Séparateur décoratif */}
      <div style={{
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(200,168,75,0.3), rgba(0,212,255,0.3), transparent)',
      }} />

      {/* Section Contact */}
      <Contact onRobloxRain={handleRobloxRain} />

      {/* Footer */}
      <Footer onScrollTo={scrollToSection} onRobloxRain={handleRobloxRain} />

      {/* Effet Pluie Roblox — déclenché par tout bouton Roblox du site */}
      <RobloxRain active={robloxRainActive} onDone={handleRainDone} />

      {/* Bouton retour en haut */}
      <BackToTop />
    </div>
  );
}

// ============================================================
// BACK TO TOP BUTTON
// ============================================================
function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      style={{
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        width: '44px',
        height: '44px',
        borderRadius: '10px',
        background: 'linear-gradient(135deg, var(--accent-gold), var(--accent-gold-light))',
        border: 'none',
        color: 'var(--bg-primary)',
        fontSize: '0.9rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? 'all' : 'none',
        transform: visible ? 'translateY(0)' : 'translateY(10px)',
        transition: 'all 0.3s ease',
        zIndex: 900,
        boxShadow: '0 4px 20px rgba(200,168,75,0.4)',
      }}
      aria-label="Retour en haut"
    >
      <i className="fa-solid fa-chevron-up" />
    </button>
  );
}
