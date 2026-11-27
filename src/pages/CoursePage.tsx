import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { classicProblems, storageTypes } from '../data/course'
import { storageClasses } from '../data/storageClasses'
import { PixelButton } from '../components/PixelButton'

export function CoursePage() {
  return (
    <div className="content-page course-page">
      <section className="page-intro"><span className="eyebrow">COURS AMAZON S3 · 5 MIN DE LECTURE</span><h1>Amazon S3, <span>en clair.</span></h1><p>Découvre les buckets, objets, clés, classes, la durabilité et la disponibilité d’Amazon S3. EBS et EFS servent uniquement de comparaison.</p></section>
      <motion.section className="course-block" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <div className="course-heading"><span className="section-index">01 / POURQUOI S3 ?</span><h2>Le stockage classique<br />a ses limites.</h2><p>Amazon S3 évite de gérer soi-même les disques, la capacité et la réplication des fichiers.</p></div>
        <div className="problem-grid">{classicProblems.map((item, index) => <article className="problem-card" key={item.title}><span className="problem-icon">{['▤', '⚡', '$', '⚙'][index]}</span><span className="feature-no">0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
        <div className="answer-strip"><span>LA RÉPONSE AMAZON S3</span><p>Stockage d’objets à la demande · Capacité élastique · Résilience gérée par AWS · Paiement selon l’usage</p></div>
      </motion.section>
      <motion.section className="course-block" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <div className="course-heading"><span className="section-index">02 / S3 FACE AUX AUTRES SERVICES</span><h2>Amazon S3 et<br />les autres stockages.</h2><p>Compare EBS et EFS pour situer Amazon S3, puis découvre son modèle de stockage par objets, buckets et clés.</p></div>
        <div className="storage-type-grid">{storageTypes.map((type) => <article key={type.id} className={`storage-type-card ${type.color}`}><div className="type-icon">{type.icon}</div><span className="type-subtitle">{type.subtitle}</span><h3>{type.name}</h3><p>{type.description}</p></article>)}</div>
        <div className="key-example"><span className="example-tag">EXEMPLE DE CLÉ S3</span><code>photos/2026/vacances.jpg</code><p><b>photos/ n’est pas un vrai dossier.</b> Toute cette chaîne est une clé unique qui identifie l’objet dans son bucket.</p></div>
        <div className="s3-transition"><span>ET MAINTENANT, PLACE À S3</span><p>Après avoir comparé EBS, EFS et S3, concentrons-nous sur <b>Amazon S3</b> : comment protéger ses objets, comprendre leur disponibilité et choisir la bonne classe de stockage.</p></div>
      </motion.section>
      <motion.section className="course-block reliability-block" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <div className="course-heading"><span className="section-index">03 / PROTÉGER LES OBJETS S3</span><h2>Durabilité ≠<br />disponibilité.</h2><p>Pour un objet S3, la durabilité et la disponibilité répondent à deux questions différentes.</p></div>
        <div className="reliability-grid">
          <article className="metric-card"><span className="metric-label">DURABILITÉ · S3 STANDARD</span><strong>99,999999999<span> %</span></strong><div className="metric-visual">✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦ ✦</div><h3>Mon fichier sera-t-il toujours là dans le futur ?</h3><p>« 11 neuf » : pour 10 millions d’objets, on estime environ une perte tous les 10 000 ans. La réplication sur plusieurs disques et plusieurs AZ protège les données.</p></article>
          <article className="metric-card availability"><span className="metric-label">DISPONIBILITÉ · S3 STANDARD</span><strong>99,99<span> %</span></strong><div className="metric-visual">◷ <b>≈ 53 MIN / AN</b></div><h3>Puis-je lire mon fichier maintenant ?</h3><p>Une disponibilité de 99,99 % correspond à environ 53 minutes d’indisponibilité maximale par an.</p></article>
        </div>
      </motion.section>
      <motion.section className="course-block" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <div className="course-heading"><span className="section-index">04 / LES CLASSES S3</span><h2>Range au bon<br />endroit.</h2><p>La classe de stockage S3 choisie influence le coût, le temps de récupération et la disponibilité.</p></div>
        <div className="class-context"><span>AMAZON S3 · CLASSES DE STOCKAGE</span><p>Les cartes ci-dessous sont toutes des classes S3. Le <b>99,99 % de disponibilité présenté juste au-dessus correspond à S3 Standard</b> ; chaque classe a son propre taux, affiché sur sa carte. La durabilité reste identique pour toutes : 11 neuf.</p><small>« — » indique une disponibilité non précisée dans cette fiche.</small></div>
        <div className="class-grid">{storageClasses.map((storageClass, index) => <article key={storageClass.id} className={`class-card ${storageClass.color}`}><span className="class-number">0{index + 1}</span><span className="class-orbit">◉</span><h3>{storageClass.name}</h3><p>{storageClass.use}</p><div className="class-price">{storageClass.priceLabel}</div><div className="class-details"><span>DISPONIBILITÉ <b>{storageClass.availability}</b></span><span>RÉCUP. <b>{storageClass.retrievalFee}</b></span><span>ACCÈS <b>{storageClass.retrieval}</b></span></div></article>)}</div>
        <div className="durability-note"><span>✦</span><p><b>À retenir :</b> toutes les classes ont la même durabilité (99,999999999 %). Ce qui change : le prix, la vitesse de récupération et la disponibilité.</p></div>
      </motion.section>
      <motion.section className="course-block lifecycle-block" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <div className="course-heading"><span className="section-index">05 / CYCLE DE VIE S3</span><h2>Automatiser le<br />tri des objets S3.</h2><p>Les règles de cycle de vie S3 déplacent ou suppriment automatiquement les objets selon leur ancienneté.</p></div>
        <div className="lifecycle-panel"><div className="lifecycle-step"><span>JOUR 0</span><b>STANDARD</b><i>📦</i><small>Accès fréquent</small></div><span className="lifecycle-arrow">→</span><div className="lifecycle-step"><span>APRÈS 30 JOURS</span><b>STANDARD-IA</b><i>🧊</i><small>Accès rare</small></div><span className="lifecycle-arrow">→</span><div className="lifecycle-step"><span>APRÈS 90 JOURS</span><b>GLACIER</b><i>❄</i><small>Archive</small></div></div>
        <div className="lifecycle-details"><p>Applique la règle à tout un bucket ou cible certains objets avec un préfixe comme <code>logs/</code> ou des tags.</p><p><b>S3 ne mesure pas les accès.</b> Il utilise un délai en jours comme repère. Si l’usage est imprévisible, Intelligent-Tiering s’adapte seul.</p></div>
      </motion.section>
      <div className="course-end"><div><span className="eyebrow">À TOI DE JOUER</span><h2>La théorie, c’est fait.<br />Place à la pratique.</h2></div><Link to="/jeux"><PixelButton>Voir les mini-jeux <span>↗</span></PixelButton></Link></div>
    </div>
  )
}
