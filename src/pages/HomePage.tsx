import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { PixelButton } from '../components/PixelButton'
import { Clerk, Customer } from '../components/Sprites'

export function HomePage() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          <span className="eyebrow"><span className="eyebrow-dot" /> MINI-COURS INTERACTIF · AMAZON S3</span>
          <h1>AMAZON S3<br /><span>Le stockage cloud,</span><br />version boutique<span className="title-dot">.</span></h1>
          <p>Découvre Amazon S3 : buckets, objets, clés, classes de stockage, durabilité et disponibilité. Compare S3 à EBS et EFS, puis entraîne-toi dans trois mini-jeux.</p>
          <div className="hero-actions"><Link to="/cours"><PixelButton>Découvrir le cours <span aria-hidden="true">↗</span></PixelButton></Link><Link to="/jeux"><PixelButton variant="secondary">Jouer maintenant <span aria-hidden="true">▶</span></PixelButton></Link></div>
          <div className="hero-meta"><span>✦ 3 MINI-JEUX S3</span><span>◈ 100 % SIMULÉ</span><span>⌘ À TON RYTHME</span></div>
        </motion.div>
        <motion.div className="hero-scene pixel-panel" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15 }}>
          <div className="scene-top"><span>FIG. 01 — TON CLOUD</span><span className="scene-lights"><i /><i /><i /></span></div>
          <div className="hero-shop">
            <div className="cloud-cloud"><span>☁</span><b>TES FICHIERS,<br />BIEN GARDÉS</b></div>
            <div className="hero-cloud-dots"><i /><i /><i /><i /><i /></div>
            <div className="hero-shelf"><span>▧</span><span>▤</span><span>♫</span><span>▶</span><span>▰</span></div>
            <div className="shop-sign">AMAZON S3</div>
            <div className="shop-counter"><div className="hero-clerk"><Clerk /><span>VENDEUR</span></div><div className="hero-customers"><Customer color="blue" /><Customer color="violet" /><Customer color="pink" /></div></div>
          </div>
          <div className="scene-caption"><span><i className="legend-dot" /> OBJETS STOCKÉS</span><span>US-EAST-1 <b>● OPÉRATIONNEL</b></span></div>
          <span className="scene-sticker">CLOUD<br />MADE<br />SIMPLE</span>
        </motion.div>
      </section>
      <section className="home-bottom">
        <div className="home-bottom-copy"><span className="section-index">01 / AMAZON S3</span><h2>Des objets aux<br />classes de stockage.</h2><p>Comprends comment Amazon S3 range les objets dans des buckets, les identifie par des clés et adapte leur coût selon leur usage.</p><Link to="/cours" className="text-link">Commencer le cours S3 <span>→</span></Link></div>
        <div className="home-feature-grid">
          <article className="feature-mini"><span className="feature-icon">▣</span><span className="feature-no">01</span><h3>Comprendre S3</h3><p>Buckets, objets, clés et classes de stockage.</p></article>
          <article className="feature-mini"><span className="feature-icon">▤</span><span className="feature-no">02</span><h3>Explorer S3</h3><p>Durabilité, disponibilité et cycle de vie des objets.</p></article>
          <article className="feature-mini"><span className="feature-icon">✦</span><span className="feature-no">03</span><h3>Jouer avec S3</h3><p>Simule les accès et le rangement des objets.</p></article>
        </div>
      </section>
      <section className="home-cta"><span className="cta-star">✳</span><div><span className="eyebrow">APPRENDS AMAZON S3 EN JOUANT</span><h2>On ouvre la boutique S3 ?</h2></div><Link to="/jeux"><PixelButton variant="secondary">Explorer les jeux S3 <span>↗</span></PixelButton></Link></section>
    </div>
  )
}
