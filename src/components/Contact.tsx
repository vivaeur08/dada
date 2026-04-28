import { useState } from 'react';

interface ContactProps {
  onRobloxRain: () => void;
}

export default function Contact({ onRobloxRain }: ContactProps) {
  const [formData, setFormData] = useState({ name: '', email: '', project: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulation d'envoi (à remplacer par votre backend ou service email)
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', email: '', project: '', message: '' });
  };

  return (
    <section className="contact-section" id="contact">
      <div className="section-header reveal">
        <span className="section-eyebrow">Collaboration</span>
        <h2 className="section-title">
          Travaillons <span>Ensemble</span>
        </h2>
        <p className="section-desc">
          Vous avez un projet ambitieux ? Je suis disponible pour des collaborations avec des studios et porteurs de projets sérieux.
        </p>
        <div className="section-divider" />
      </div>

      <div className="contact-grid" style={{ maxWidth: '1000px', margin: '0 auto' }}>
        {/* Infos de contact */}
        <div className="contact-info reveal">
          <h3>Entrons en contact</h3>
          <p>
            Que ce soit pour un projet de jeu complet, un map design ou des builds spécifiques,
            je réponds sous 24h. Discutons de votre vision.
          </p>

          <div className="contact-links">
            {/* Email */}
            <a
              className="contact-link"
              href="mailto:jojolegeek6192@gmail.com"
            >
              <div className="contact-link-icon email">
                <i className="fa-solid fa-envelope" />
              </div>
              <div className="contact-link-text">
                <span className="contact-link-label">Email</span>
                <span className="contact-link-value">jojolegeek6192@gmail.com</span>
              </div>
              <i className="fa-solid fa-arrow-right" style={{ marginLeft: 'auto', color: 'var(--accent-gold)', fontSize: '0.8rem' }} />
            </a>

            {/* Roblox — déclenche la pluie de logos */}
            <div
              className="contact-link"
              onClick={onRobloxRain}
              style={{ cursor: 'pointer' }}
              title="Voir le profil Roblox de JojoLeGeek_YT"
            >
              <div className="contact-link-icon roblox">
                <i className="fa-solid fa-gamepad" />
              </div>
              <div className="contact-link-text">
                <span className="contact-link-label">Roblox</span>
                <span className="contact-link-value">JojoLeGeek_YT</span>
              </div>
              <i className="fa-solid fa-arrow-right" style={{ marginLeft: 'auto', color: 'var(--accent-neon)', fontSize: '0.8rem' }} />
            </div>
          </div>

          {/* Disponibilité */}
          <div style={{
            marginTop: '2rem',
            padding: '1.2rem',
            background: 'rgba(0,212,255,0.05)',
            border: '1px solid rgba(0,212,255,0.15)',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
          }}>
            <div style={{
              width: '10px', height: '10px',
              borderRadius: '50%',
              background: '#22c55e',
              boxShadow: '0 0 10px rgba(34,197,94,0.7)',
              flexShrink: 0,
              animation: 'pulse-glow 2s ease-in-out infinite',
            }} />
            <div>
              <div style={{ fontFamily: 'var(--font-main)', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Disponible pour de nouveaux projets
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                Réponse sous 24 heures · Devis gratuit
              </div>
            </div>
          </div>
        </div>

        {/* Formulaire */}
        <div className="reveal">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label htmlFor="name">Nom / Studio</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Votre nom ou studio"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="contact@studio.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="project">Type de projet</label>
              <input
                type="text"
                id="project"
                name="project"
                placeholder="Ex: Map de jeu, Open World, Build Battle..."
                value={formData.project}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Description du projet</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Décrivez votre vision, vos besoins, votre budget approximatif..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start' }}>
              <i className="fa-solid fa-paper-plane" />
              Envoyer le message
            </button>

            <div className={`form-success ${submitted ? 'visible' : ''}`}>
              <i className="fa-solid fa-circle-check" />
              Message envoyé ! Je vous recontacte sous 24h.
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
