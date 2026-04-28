import { useEffect, useRef } from 'react';

// ============================================================
// ROBLOX RAIN — Effet "WOW"
// Lorsqu'on clique sur le bouton/lien Roblox, des logos Roblox
// tombent du haut de l'écran comme de la pluie.
// Image utilisée : https://img.icons8.com/plasticine/1200/roblox-new.jpg
// ============================================================

interface RobloxRainProps {
  active: boolean;
  onDone: () => void;
}

const ROBLOX_LOGO = 'https://img.icons8.com/plasticine/1200/roblox-new.jpg';
const PARTICLE_COUNT = 30;
const DURATION_MS = 3000;

export default function RobloxRain({ active, onDone }: RobloxRainProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!active) return;
    const container = containerRef.current;
    if (!container) return;

    // Nettoyer les anciens éléments
    container.innerHTML = '';

    // Créer les particules
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const particle = document.createElement('img');
      particle.src = ROBLOX_LOGO;
      particle.alt = 'Roblox';
      particle.className = 'roblox-particle';

      // Position X aléatoire
      const x = Math.random() * 95;
      particle.style.left = `${x}vw`;

      // Délai aléatoire pour effet naturel
      const delay = Math.random() * 1.5;
      particle.style.animationDelay = `${delay}s`;

      // Durée aléatoire pour variation
      const dur = 1.5 + Math.random() * 1.5;
      particle.style.animationDuration = `${dur}s`;

      // Taille légèrement variable
      const size = 35 + Math.random() * 30;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;

      // Rotation aléatoire initiale
      const startRotate = Math.random() * 360;
      particle.style.transform = `rotate(${startRotate}deg)`;

      container.appendChild(particle);
    }

    // Ouvrir le profil Roblox dans un nouvel onglet après l'animation
    const robloxUrl = 'https://www.roblox.com/users/search?keyword=JojoLeGeek_YT';
    setTimeout(() => {
      window.open(robloxUrl, '_blank', 'noopener,noreferrer');
    }, 800);

    // Nettoyer après l'animation
    timerRef.current = setTimeout(() => {
      if (container) container.innerHTML = '';
      onDone();
    }, DURATION_MS + 500);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [active, onDone]);

  return (
    <div
      ref={containerRef}
      className="roblox-rain-container"
      style={{ display: active ? 'block' : 'none' }}
    />
  );
}
