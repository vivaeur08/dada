import { useEffect, useRef } from 'react';

interface HeroProps {
  onScrollTo: (section: string) => void;
  onRobloxRain: () => void;
}

export default function Hero({ onScrollTo, onRobloxRain }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Particules flottantes en fond
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{
      x: number; y: number; vx: number; vy: number;
      size: number; alpha: number; color: string;
    }> = [];

    const colors = ['rgba(200,168,75,', 'rgba(0,212,255,', 'rgba(240,201,107,'];

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.alpha})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section className="hero" id="hero">
      {/* Canvas particules */}
      <canvas ref={canvasRef} id="particles-canvas" />

      <div className="hero-container container">
        {/* Texte gauche */}
        <div className="hero-content">
          <div className="hero-badge">
            <i className="fa-solid fa-cube" />
            Builder Roblox Expert
          </div>

          <h1 className="hero-title">
            Bienvenue dans
            <span className="name">l'univers de JojoLeGeek</span>
          </h1>

          <p className="hero-subtitle">Roblox Studio Builder &amp; World Designer</p>

          <p className="hero-description">
            Je conçois des <strong style={{ color: 'var(--accent-gold)' }}>environnements immersifs</strong>,
            des mondes détaillés et des expériences de jeu uniques dans Roblox Studio.
            De la conception créative à la livraison finale — qualité premium, délais respectés.
          </p>

          {/* Stats */}
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-number">50+</div>
              <div className="hero-stat-label">Projets</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-number">5+</div>
              <div className="hero-stat-label">Ans d'XP</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-number">100%</div>
              <div className="hero-stat-label">Satisfaction</div>
            </div>
          </div>

          <div className="hero-actions">
            <button className="btn-primary" onClick={() => onScrollTo('projects')}>
              <i className="fa-solid fa-images" />
              Voir mes Builds
            </button>
            <button className="btn-secondary" onClick={onRobloxRain}>
              <i className="fa-solid fa-gamepad" />
              Profil Roblox
            </button>
          </div>
        </div>

        {/* Photo profil droite */}
        <div className="hero-visual">
          <div className="profile-frame">
            {/* 
              ============================================================
              PLACEMENT PHOTO DE PROFIL :
              Remplacez le div.profile-placeholder ci-dessous par :
              <img src="/images/profile.jpg" alt="JojoLeGeek_YT" className="profile-img" />
              ============================================================
            */}
            <div className="profile-placeholder">
              <i className="fa-solid fa-user" />
              <span>Photo de profil</span>
            </div>

            {/* Badges flottants */}
            <div className="orbit-badge top-right">
              <i className="fa-solid fa-star" />
              Builder Pro
            </div>
            <div className="orbit-badge bottom-left">
              <i className="fa-solid fa-bolt" />
              Roblox Studio
            </div>
            <div className="orbit-badge bottom-right">
              <i className="fa-solid fa-check-circle" />
              Disponible
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          cursor: 'pointer',
          animation: 'float 2s ease-in-out infinite',
          zIndex: 2,
        }}
        onClick={() => onScrollTo('about')}
      >
        <span style={{ fontSize: '0.65rem', letterSpacing: '0.2em', color: 'var(--text-muted)', fontFamily: 'var(--font-main)', textTransform: 'uppercase' }}>
          Scroll
        </span>
        <i className="fa-solid fa-chevron-down" style={{ color: 'var(--accent-gold)', fontSize: '0.9rem' }} />
      </div>
    </section>
  );
}
