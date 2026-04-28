import { useEffect, useRef } from 'react';

const skills = [
  { name: 'Roblox Studio', icon: 'fa-solid fa-cube', pct: 97 },
  { name: 'Architecture & Level Design', icon: 'fa-solid fa-building', pct: 93 },
  { name: 'Terrain & Environnement', icon: 'fa-solid fa-mountain', pct: 90 },
  { name: 'Éclairage & Atmosphère', icon: 'fa-solid fa-sun', pct: 88 },
  { name: 'Optimisation & Performance', icon: 'fa-solid fa-gauge-high', pct: 85 },
  { name: 'Scripting Lua (bases)', icon: 'fa-solid fa-code', pct: 70 },
];

const tags = [
  'Roblox Studio', 'Level Design', 'World Building', 'Terrain',
  'Éclairage', 'Architecture', 'Ambiance', 'Props Custom',
  'Optimisation', 'Lua Scripting', 'GFX', 'Concept Art',
];

export default function About() {
  const barsRef = useRef<HTMLDivElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animated.current) {
            animated.current = true;
            const fills = document.querySelectorAll('.skill-bar-fill');
            fills.forEach((fill) => {
              const target = (fill as HTMLElement).dataset.pct || '0';
              setTimeout(() => {
                (fill as HTMLElement).style.width = `${target}%`;
              }, 100);
            });
          }
        });
      },
      { threshold: 0.3 }
    );
    if (barsRef.current) observer.observe(barsRef.current);
    return () => observer.disconnect();
  }, []);

  // Reveal on scroll
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="about-section" id="about">
      <div className="section-header reveal">
        <span className="section-eyebrow">Qui suis-je</span>
        <h2 className="section-title">
          Crafté pour le <span>détail</span>
        </h2>
        <p className="section-desc">
          Passionné par la création de mondes depuis des années, je transforme vos idées en expériences visuellement saisissantes.
        </p>
        <div className="section-divider" />
      </div>

      <div className="about-grid">
        {/* Texte */}
        <div className="about-text reveal">
          <h3>Builder avec une vision d'artiste</h3>
          <p>
            Je m'appelle <strong>JojoLeGeek_YT</strong>, builder Roblox spécialisé dans la création d'environnements
            de jeu haute-fidélité. Mon approche mêle <strong>rigueur technique</strong> et <strong>sens artistique</strong> pour
            produire des mondes qui marquent les joueurs.
          </p>
          <p>
            Qu'il s'agisse d'un simple obtiicle à parcourir, d'un immense open-world ou d'un jeu de type simulator
            ultra-détaillé, j'apporte le même niveau d'exigence et de soin à chaque projet.
          </p>
          <p>
            <strong>Disponible pour des collaborations freelance</strong> avec les studios et porteurs de projets
            qui cherchent l'excellence visuelle dans leurs expériences Roblox.
          </p>

          <div className="skills-list" style={{ marginTop: '1.5rem' }}>
            {tags.map((tag) => (
              <span key={tag} className="skill-tag">{tag}</span>
            ))}
          </div>
        </div>

        {/* Barres de compétences */}
        <div className="skills-bars reveal" ref={barsRef}>
          {skills.map((skill) => (
            <div className="skill-bar-item" key={skill.name}>
              <div className="skill-bar-header">
                <span className="skill-bar-name">
                  <i className={skill.icon} />
                  {skill.name}
                </span>
                <span className="skill-bar-pct">{skill.pct}%</span>
              </div>
              <div className="skill-bar-track">
                <div
                  className="skill-bar-fill"
                  data-pct={skill.pct}
                  style={{ width: '0%' }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
