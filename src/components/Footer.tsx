interface FooterProps {
  onScrollTo: (section: string) => void;
  onRobloxRain: () => void;
}

export default function Footer({ onScrollTo, onRobloxRain }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-logo">JojoLeGeek_YT</div>

        <div className="footer-socials">
          <a
            className="footer-social"
            href="mailto:jojolegeek6192@gmail.com"
            title="Email"
          >
            <i className="fa-solid fa-envelope" />
          </a>
          <div
            className="footer-social"
            title="Profil Roblox"
            onClick={onRobloxRain}
            style={{ cursor: 'pointer' }}
          >
            <i className="fa-solid fa-gamepad" />
          </div>
          <a
            className="footer-social"
            href="#"
            title="YouTube"
          >
            <i className="fa-brands fa-youtube" />
          </a>
          <a
            className="footer-social"
            href="#"
            title="Discord"
          >
            <i className="fa-brands fa-discord" />
          </a>
        </div>

        <nav style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          {[
            { label: 'Accueil', section: 'hero' },
            { label: 'À propos', section: 'about' },
            { label: 'Projets', section: 'projects' },
            { label: 'Contact', section: 'contact' },
          ].map((item) => (
            <button
              key={item.section}
              onClick={() => onScrollTo(item.section)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                fontFamily: 'var(--font-main)',
                fontSize: '0.78rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'color 0.3s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-gold)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <p className="footer-copy">
          © {year} <span>JojoLeGeek_YT</span> — Tous droits réservés.
          Conçu avec passion pour le monde du <span>Roblox Building</span>.
        </p>
      </div>
    </footer>
  );
}
