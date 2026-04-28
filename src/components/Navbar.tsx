import { useState, useEffect } from 'react';

interface NavbarProps {
  onNavClick: (section: string) => void;
}

export default function Navbar({ onNavClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'À propos', section: 'about' },
    { label: 'Projets', section: 'projects' },
    { label: 'Contact', section: 'contact' },
  ];

  const handleClick = (section: string) => {
    onNavClick(section);
    setMenuOpen(false);
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        {/* Logo */}
        <span className="nav-logo" onClick={() => handleClick('hero')}>
          JojoLeGeek
          <span style={{ color: 'var(--accent-neon)', fontWeight: 300 }}>_YT</span>
        </span>

        {/* Desktop nav */}
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.section}>
              <a onClick={() => handleClick(item.section)}>{item.label}</a>
            </li>
          ))}
          <li>
            <a
              className="nav-cta"
              onClick={() => handleClick('contact')}
            >
              Me Contacter
            </a>
          </li>
        </ul>

        {/* Burger */}
        <button
          className={`nav-burger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`mobile-menu-overlay ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`} style={{ display: 'flex' }}>
        {navItems.map((item) => (
          <a key={item.section} onClick={() => handleClick(item.section)}>
            {item.label}
          </a>
        ))}
        <a
          onClick={() => handleClick('contact')}
          style={{ color: 'var(--accent-gold)', marginTop: '1rem' }}
        >
          Me Contacter
        </a>
      </div>
    </>
  );
}
