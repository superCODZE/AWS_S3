import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Clerk, Customer } from '../components/Sprites'

const learningTopics = [
  {
    title: 'C’est quoi Amazon S3 ?',
    description: 'Découvre comment les buckets, les objets et les clés organisent tes fichiers dans le cloud.',
  },
  {
    title: 'Durabilité et disponibilité',
    description: 'Comprends la différence entre conserver tes données et pouvoir y accéder quand tu en as besoin.',
  },
  {
    title: 'Cycle de vie',
    description: 'Automatise le changement de classe ou la suppression des données.',
  },
]

export function HomePage() {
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
            Amazon S3
            <span className="title-dot">.</span>
          </h1>
          <p>
            Découvre comment Amazon S3 stocke et retrouve tes fichiers, puis
            mets tes connaissances à l’épreuve dans des expériences interactives.
          </p>
          <div className="hero-actions">
            <Link className="pixel-button primary" to="/cours">
              Découvrir le cours <span aria-hidden="true">↗</span>
            </Link>
            <Link className="pixel-button secondary" to="/jeux">
              Voir les jeux <span aria-hidden="true">▶</span>
            </Link>
          </div>
          <div className="hero-meta" aria-label="À propos du parcours">
            <span>SIMULATION LOCALE</span>
            <span>SANS COMPTE AWS</span>
            <span>À TON RYTHME</span>
          </div>
        </motion.div>

        <motion.div
          className="hero-scene pixel-panel"
          role="img"
          aria-label="Illustration pixel-art d’une boutique de stockage cloud"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: reduceMotion ? 0 : 0.15, duration: 0.45 }}
        >
          <div className="scene-top">
            <span>FIG. 01 — TON CLOUD</span>
            <span className="scene-lights" aria-hidden="true"><i /><i /><i /></span>
          </div>
          <div className="hero-shop">
            <div className="cloud-cloud">
              <span aria-hidden="true">☁</span>
              <b>TES FICHIERS,<br />BIEN GARDÉS</b>
            </div>
            <div className="hero-cloud-dots" aria-hidden="true"><i /><i /><i /><i /><i /></div>
            <div className="hero-shelf" aria-hidden="true">
              <span>▧</span><span>▤</span><span>♫</span><span>▶</span><span>▰</span>
            </div>
            <div className="shop-sign">AMAZON S3</div>
            <div className="shop-counter">
              <div className="hero-clerk"><Clerk /><span>VENDEUR</span></div>
              <div className="hero-customers">
                <Customer color="blue" />
                <Customer color="violet" />
                <Customer color="pink" />
              </div>
            </div>
          </div>
          <div className="scene-caption">
            <span><i className="legend-dot" /> OBJETS STOCKÉS</span>
            <span>SIMULATION LOCALE <b>● ACTIVE</b></span>
          </div>
          <span className="scene-sticker" aria-hidden="true">CLOUD<br />MADE<br />SIMPLE</span>
        </motion.div>
      </section>

      <motion.section
        className="learning-path"
        aria-labelledby="learning-path-title"
        {...revealSection}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <header className="section-heading">
          <span className="section-index">TON PARCOURS</span>
          <h2 id="learning-path-title">Trois étapes pour progresser</h2>
          <p>Avance à ton rythme, des premières notions aux mises en situation.</p>
        </header>
        <ol className="path-steps">
          <li className="path-step">
            <div className="path-step-heading">
              <span className="path-number">01</span>
              <span className="path-icon" aria-hidden="true">▧</span>
            </div>
            <h3>Comprendre</h3>
            <p>Pars d’une question simple : où et comment garder un fichier en ligne ?</p>
          </li>
          <li className="path-step">
            <div className="path-step-heading">
              <span className="path-number">02</span>
              <span className="path-icon" aria-hidden="true">⌕</span>
            </div>
            <h3>Explorer</h3>
            <p>Compare les approches et repère leurs usages dans des cas concrets.</p>
          </li>
          <li className="path-step">
            <div className="path-step-heading">
              <span className="path-number">03</span>
              <span className="path-icon" aria-hidden="true">▶</span>
            </div>
            <h3>Jouer</h3>
            <p>Teste tes décisions dans des scénarios courts, interactifs et simulés.</p>
          </li>
        </ol>
      </motion.section>

      <motion.section
        className="learning-topics"
        aria-labelledby="learning-topics-title"
        {...revealSection}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
      >
        <header className="section-heading">
          <span className="section-index">REPÈRES CONCRETS</span>
          <h2 id="learning-topics-title">Ce que tu vas apprendre</h2>
        </header>
        <div className="learning-topic-grid">
          {learningTopics.map((topic) => (
            <article className="learning-topic" key={topic.title}>
              <h3>{topic.title}</h3>
              <p>{topic.description}</p>
            </article>
          ))}
        </div>
      </motion.section>

      <motion.section
        className="home-cta"
        aria-labelledby="home-cta-title"
        {...revealSection}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <span className="cta-star" aria-hidden="true">✳</span>
        <div>
          <span className="eyebrow">PLACE À LA PRATIQUE</span>
          <h2 id="home-cta-title">Prêt·e à tester tes choix ?</h2>
          <p>Passe des notions à l’action avec un scénario interactif.</p>
        </div>
        <Link className="pixel-button primary" to="/jeux">
          Lancer un jeu <span aria-hidden="true">↗</span>
        </Link>
      </motion.section>
    </div>
  )
}
