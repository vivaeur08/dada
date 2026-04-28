import { useState } from 'react';

// ============================================================
// DONNÉES DES PROJETS
// Pour chaque projet, ajoutez vos images dans /images/NOM_PROJET/
// et remplacez les entrées "imageSrc: null" par votre chemin d'image.
// Exemple : imageSrc: '/images/swim-for-fish/screenshot1.jpg'
// ============================================================

interface ImageItem {
  id: number;
  label: string;
  imageSrc: string | null;
}

interface Project {
  id: string;
  name: string;
  description: string;
  tags: string[];
  stats: { visits?: string; rating?: string; builds?: string; role: string };
  images: ImageItem[];
}

const projects: Project[] = [
  {
    id: 'swim-for-fish',
    name: 'Swim For Fish',
    description:
      'Un monde aquatique immersif avec des environnements sous-marins détaillés, des coraux, des grottes et une ambiance lumineuse unique. Chaque zone a été conçue pour offrir une progression visuelle cohérente.',
    tags: ['Aquatique', 'Open World', 'Level Design', 'Ambiance'],
    stats: { visits: '2.5M+', rating: '93%', role: 'Builder Principal' },
    images: [
      // ---- ZONE IMAGE 1 : Image principale (grande) ----
      // Remplacez null par : '/images/swim-for-fish/main.jpg'
      { id: 1, label: 'Vue Principale — /images/swim-for-fish/main.jpg', imageSrc: null },
      // ---- ZONE IMAGE 2 ----
      { id: 2, label: 'Zone Coraux — /images/swim-for-fish/coraux.jpg', imageSrc: null },
      // ---- ZONE IMAGE 3 ----
      { id: 3, label: 'Grotte Secrète — /images/swim-for-fish/grotte.jpg', imageSrc: null },
      // ---- ZONE IMAGE 4 ----
      { id: 4, label: 'Fond Marin — /images/swim-for-fish/fond.jpg', imageSrc: null },
      // ---- ZONE IMAGE 5 ----
      { id: 5, label: 'Ambiance Lumière — /images/swim-for-fish/lumiere.jpg', imageSrc: null },
    ],
  },
  {
    id: 'build-bat',
    name: 'Build Bat',
    description:
      'Expérience compétitive de build battle avec arènes dynamiques, plateformes variées et décors inspirants. L\'architecture des arènes favorise la créativité des joueurs tout en maintenant des performances optimales.',
    tags: ['Compétitif', 'Arènes', 'Architecture', 'PvP'],
    stats: { visits: '1.8M+', rating: '91%', role: 'Lead Builder' },
    images: [
      // ---- ZONE IMAGE 1 : Image principale (grande) ----
      { id: 1, label: 'Arène Principale — /images/build-bat/arena.jpg', imageSrc: null },
      // ---- ZONE IMAGE 2 ----
      { id: 2, label: 'Zone Centrale — /images/build-bat/centre.jpg', imageSrc: null },
      // ---- ZONE IMAGE 3 ----
      { id: 3, label: 'Coulisses — /images/build-bat/coulisses.jpg', imageSrc: null },
      // ---- ZONE IMAGE 4 ----
      { id: 4, label: 'Vue Aérienne — /images/build-bat/aerien.jpg', imageSrc: null },
      // ---- ZONE IMAGE 5 ----
      { id: 5, label: 'Détail Déco — /images/build-bat/deco.jpg', imageSrc: null },
    ],
  },
  {
    id: 'exemple3',
    name: 'Exemple 3',
    description:
      'Description de votre projet #3 — Remplacez ce texte par la présentation de votre expérience Roblox. Mentionnez le concept, les défis surmontés et les choix artistiques.',
    tags: ['Tag 1', 'Tag 2', 'Tag 3', 'Tag 4'],
    stats: { visits: 'N/A', rating: '—', role: 'Builder' },
    images: [
      // ---- ZONE IMAGE 1 : Image principale (grande) ----
      { id: 1, label: 'Screenshot 1 — /images/exemple3/main.jpg', imageSrc: null },
      // ---- ZONE IMAGE 2 ----
      { id: 2, label: 'Screenshot 2 — /images/exemple3/img2.jpg', imageSrc: null },
      // ---- ZONE IMAGE 3 ----
      { id: 3, label: 'Screenshot 3 — /images/exemple3/img3.jpg', imageSrc: null },
      // ---- ZONE IMAGE 4 ----
      { id: 4, label: 'Screenshot 4 — /images/exemple3/img4.jpg', imageSrc: null },
      // ---- ZONE IMAGE 5 ----
      { id: 5, label: 'Screenshot 5 — /images/exemple3/img5.jpg', imageSrc: null },
    ],
  },
  {
    id: 'exemple4',
    name: 'Exemple 4',
    description:
      'Description de votre projet #4 — Remplacez ce texte par la présentation de votre expérience Roblox. Mentionnez le concept, les défis surmontés et les choix artistiques.',
    tags: ['Tag 1', 'Tag 2', 'Tag 3'],
    stats: { visits: 'N/A', rating: '—', role: 'Builder' },
    images: [
      { id: 1, label: 'Screenshot 1 — /images/exemple4/main.jpg', imageSrc: null },
      { id: 2, label: 'Screenshot 2 — /images/exemple4/img2.jpg', imageSrc: null },
      { id: 3, label: 'Screenshot 3 — /images/exemple4/img3.jpg', imageSrc: null },
      { id: 4, label: 'Screenshot 4 — /images/exemple4/img4.jpg', imageSrc: null },
      { id: 5, label: 'Screenshot 5 — /images/exemple4/img5.jpg', imageSrc: null },
    ],
  },
  {
    id: 'exemple5',
    name: 'Exemple 5',
    description:
      'Description de votre projet #5 — Remplacez ce texte par la présentation de votre expérience Roblox. Mentionnez le concept, les défis surmontés et les choix artistiques.',
    tags: ['Tag 1', 'Tag 2', 'Tag 3'],
    stats: { visits: 'N/A', rating: '—', role: 'Builder' },
    images: [
      { id: 1, label: 'Screenshot 1 — /images/exemple5/main.jpg', imageSrc: null },
      { id: 2, label: 'Screenshot 2 — /images/exemple5/img2.jpg', imageSrc: null },
      { id: 3, label: 'Screenshot 3 — /images/exemple5/img3.jpg', imageSrc: null },
      { id: 4, label: 'Screenshot 4 — /images/exemple5/img4.jpg', imageSrc: null },
      { id: 5, label: 'Screenshot 5 — /images/exemple5/img5.jpg', imageSrc: null },
    ],
  },
];

// ============================================================
// LIGHTBOX COMPONENT
// ============================================================
interface LightboxProps {
  project: Project | null;
  imageIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

function Lightbox({ project, imageIndex, onClose, onPrev, onNext }: LightboxProps) {
  if (!project) return null;
  const image = project.images[imageIndex];

  return (
    <div className={`lightbox ${project ? 'open' : ''}`} onClick={onClose}>
      <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose}>
          <i className="fa-solid fa-xmark" />
        </button>

        <div className="lightbox-img-wrap">
          {image.imageSrc ? (
            <img src={image.imageSrc} alt={image.label} />
          ) : (
            <div className="lightbox-placeholder">
              <i className="fa-solid fa-image" />
              {/* ============================================================
                  POUR AJOUTER L'IMAGE ICI :
                  Définissez imageSrc dans le tableau images[] ci-dessus
                  avec le chemin relatif : '/images/NOM_PROJET/fichier.jpg'
                  ============================================================ */}
              <p>Placez votre image ici</p>
              <p style={{ fontSize: '0.65rem', opacity: 0.6, textAlign: 'center' }}>{image.label}</p>
            </div>
          )}
        </div>

        <div className="lightbox-nav">
          <button className="lightbox-btn" onClick={onPrev}>
            <i className="fa-solid fa-chevron-left" /> Précédent
          </button>
          <span className="lightbox-counter">
            {imageIndex + 1} / {project.images.length}
          </span>
          <button className="lightbox-btn" onClick={onNext}>
            Suivant <i className="fa-solid fa-chevron-right" />
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// PROJECTS MAIN COMPONENT
// ============================================================
export default function Projects() {
  const [activeTab, setActiveTab] = useState(projects[0].id);
  const [lightboxProject, setLightboxProject] = useState<Project | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const activeProject = projects.find((p) => p.id === activeTab)!;

  const openLightbox = (project: Project, index: number) => {
    setLightboxProject(project);
    setLightboxIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxProject(null);
    document.body.style.overflow = '';
  };

  const prevImage = () => {
    if (!lightboxProject) return;
    setLightboxIndex((i) => (i === 0 ? lightboxProject.images.length - 1 : i - 1));
  };

  const nextImage = () => {
    if (!lightboxProject) return;
    setLightboxIndex((i) => (i === lightboxProject.images.length - 1 ? 0 : i + 1));
  };

  return (
    <section className="projects-section" id="projects">
      <div className="section-header reveal">
        <span className="section-eyebrow">Portfolio</span>
        <h2 className="section-title">
          Mes <span>Créations</span>
        </h2>
        <p className="section-desc">
          Chaque projet est une nouvelle histoire à raconter. Cliquez sur une catégorie pour explorer les builds.
        </p>
        <div className="section-divider" />
      </div>

      {/* Onglets filtres */}
      <div className="filter-tabs reveal">
        {projects.map((p) => (
          <button
            key={p.id}
            className={`filter-tab ${activeTab === p.id ? 'active' : ''}`}
            onClick={() => setActiveTab(p.id)}
          >
            {p.name}
          </button>
        ))}
      </div>

      {/* Panel actif */}
      <div className="project-panel active reveal">
        {/* En-tête du projet */}
        <div className="project-panel-header">
          <div className="project-panel-info">
            <h3>{activeProject.name}</h3>
            <p>{activeProject.description}</p>
            <div className="project-tags">
              {activeProject.tags.map((tag) => (
                <span key={tag} className="project-tag">{tag}</span>
              ))}
            </div>
          </div>

          <div className="project-panel-stats">
            {activeProject.stats.visits && activeProject.stats.visits !== 'N/A' && (
              <div className="panel-stat">
                <span className="panel-stat-num">{activeProject.stats.visits}</span>
                <span className="panel-stat-label">Visites</span>
              </div>
            )}
            {activeProject.stats.rating && activeProject.stats.rating !== '—' && (
              <div className="panel-stat">
                <span className="panel-stat-num">{activeProject.stats.rating}</span>
                <span className="panel-stat-label">Like Rate</span>
              </div>
            )}
            <div className="panel-stat">
              <span className="panel-stat-num" style={{ fontSize: '0.95rem' }}>
                {activeProject.stats.role}
              </span>
              <span className="panel-stat-label">Rôle</span>
            </div>
          </div>
        </div>

        {/* Grille images */}
        <div className="image-grid">
          {activeProject.images.map((img, idx) => (
            <div
              key={img.id}
              className="image-grid-item"
              onClick={() => openLightbox(activeProject, idx)}
            >
              {img.imageSrc ? (
                <>
                  <img
                    src={img.imageSrc}
                    alt={img.label}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div className="img-overlay">
                    <div className="img-overlay-content">
                      <i className="fa-solid fa-expand" />
                      Agrandir
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {/* 
                    ============================================================
                    PLACEMENT IMAGE — projet: {activeProject.name}, image #{idx + 1}
                    Pour remplacer ce placeholder :
                    1. Déposez votre image dans public/images/{activeProject.id}/
                    2. Dans le tableau images[] de ce projet, modifiez :
                       imageSrc: '/images/{activeProject.id}/votre-fichier.jpg'
                    ============================================================
                  */}
                  <div className="img-placeholder">
                    <i className="fa-solid fa-image" />
                    <span>
                      {idx === 0 ? 'Image principale' : `Screenshot ${idx + 1}`}
                    </span>
                  </div>
                  <div className="img-overlay">
                    <div className="img-overlay-content">
                      <i className="fa-solid fa-expand" />
                      Agrandir
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <Lightbox
        project={lightboxProject}
        imageIndex={lightboxIndex}
        onClose={closeLightbox}
        onPrev={prevImage}
        onNext={nextImage}
      />
    </section>
  );
}
