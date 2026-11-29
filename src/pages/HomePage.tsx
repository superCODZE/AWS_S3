import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { StorageHero } from '../components/StorageHero'
import { LearningArtwork } from '../components/LearningArtwork'
import { TopicsArtwork } from '../components/TopicsArtwork'
import { PracticeArtwork } from '../components/PracticeArtwork'

const learningSteps = [
  {
    title: 'Comprendre',
    description: 'Découvre comment les buckets, les objets et les clés organisent tes fichiers.',
    action: 'Lire le cours',
    to: '/cours',
    artwork: 'course',
  },
  {
    title: 'Explorer',
    description: 'Dans la boutique S3, range les fichiers selon leur fréquence d’accès.',
    action: 'Ouvrir la boutique',
    to: '/jeux/boutique',
    artwork: 'shop',
  },
  {
    title: 'Jouer',
    description: 'Choisis la bonne classe de stockage pour chaque situation du quiz.',
    action: 'Lancer le quiz',
    to: '/jeux/quiz',
    artwork: 'quiz',
  },
] as const

const learningTopics = [
  {
    title: 'Les bases d’Amazon S3',
    description: 'Comprends comment les buckets, les objets et les clés organisent tes fichiers.',
    icon: 'M3 8h18l-2 13H5zM3 8V5h18v3M9 12h6',
  },
  {
    title: 'Durabilité et disponibilité',
    description: 'Distingue la conservation de tes données de la possibilité d’y accéder quand tu en as besoin.',
    icon: 'M12 2 4 5v7l3 5 5 4 5-4 3-5V5zM8 11l3 3 5-5',
  },
  {
    title: 'Cycle de vie',
    description: 'Définis quand un objet doit changer de classe de stockage ou être supprimé.',
    icon: 'M4 9V6l3-3h10l3 3v3m-4-4 4 4 3-4M20 15v3l-3 3H7l-3-3v-3m4 4-4-4-3 4',
  },
]

export function HomePage() {
  const [pathPaused, setPathPaused] = useState(false)
  const reduceMotion = useReducedMotion() ?? false
  const revealSection = reduceMotion
    ? { initial: false }
    : { initial: { opacity: 0, y: 22 }, whileInView: { opacity: 1, y: 0 } }

  return (
    <div className="home-page">
      <section className="hero-section" aria-labelledby="home-title">
        <motion.div
          className="hero-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.45 }}
        >
          <h1 id="home-title">
            Amazon S3,<br />
            <span className="hero-title-accent">en pratique.</span>
          </h1>
          <p>
            Apprends à stocker et à retrouver tes fichiers dans le cloud.
            Entraîne-toi avec la boutique S3 et le quiz.
          </p>
          <div className="hero-actions">
            <Link className="pixel-button primary" to="/cours">
              Commencer le cours
            </Link>
            <Link className="pixel-button secondary" to="/jeux">
              Voir les jeux
            </Link>
          </div>
          <div className="hero-meta" aria-label="À propos du parcours">
            <span>Simulations locales</span>
            <span>Sans compte AWS</span>
          </div>
        </motion.div>

        <StorageHero />
      </section>

      <motion.section
        className="learning-path"
        aria-labelledby="learning-path-title"
        {...revealSection}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <header className="path-heading">
          <div>
            <h2 id="learning-path-title">Ton parcours S3</h2>
            <p>Trois étapes, à ton rythme.</p>
          </div>
          {!reduceMotion && (
            <button className="path-motion-toggle" type="button" onClick={() => setPathPaused(!pathPaused)}>
              <span aria-hidden="true">{pathPaused ? '▶' : 'Ⅱ'}</span>
              {pathPaused ? 'Reprendre les animations' : 'Mettre les animations en pause'}
            </button>
          )}
        </header>
        <ol className="path-steps" data-paused={pathPaused}>
          {learningSteps.map(({ title, description, action, to, artwork }, index) => (
            <li className="path-step" key={title}>
              <div className="path-artwork-stage"><LearningArtwork kind={artwork} /></div>
              <div className="path-step-copy">
                <span className="path-number">ÉTAPE {index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <Link className="path-link" to={to} reloadDocument>{action}</Link>
            </li>
          ))}
        </ol>
      </motion.section>

      <section className="learning-topics" aria-labelledby="learning-topics-title">
        <header className="topics-heading">
          <h2 id="learning-topics-title">Ce que tu vas <span>apprendre</span></h2>
        </header>
        <ul className="learning-topic-list" role="list">
          {learningTopics.map(({ title, description, icon }) => (
            <li className="learning-topic" key={title}>
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d={icon} fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ul>
        <TopicsArtwork reduceMotion={reduceMotion} />
      </section>

      <section className="home-cta" aria-labelledby="home-cta-title">
        <div className="practice-copy">
          <span className="eyebrow">PLACE À LA PRATIQUE</span>
          <h2 id="home-cta-title">À toi de <span>jouer.</span></h2>
          <p>Range les fichiers dans la boutique S3 ou teste tes choix dans le quiz sur les classes de stockage.</p>
          <Link className="pixel-button primary" to="/jeux" reloadDocument>
            Choisir un jeu
          </Link>
        </div>
        <PracticeArtwork reduceMotion={reduceMotion} />
      </section>
    </div>
  )
}
