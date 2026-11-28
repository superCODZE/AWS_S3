import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { classicProblems, storageTypes } from '../data/course'
import { storageClasses } from '../data/storageClasses'
import { PixelButton } from '../components/PixelButton'

const priceFormatter = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 4, useGrouping: false })

const formatPrice = (price: number, priceRangeEnd?: number) => (
  priceRangeEnd === undefined
    ? `~${priceFormatter.format(price)}`
    : `${priceFormatter.format(price)} → ${priceFormatter.format(priceRangeEnd)}`
)

export function CoursePage() {
  return (
    <div className="content-page course-page">
      <header className="page-intro course-intro">
        <span className="eyebrow">COURS AMAZON S3 · 5 MIN DE LECTURE</span>
        <h1>Amazon S3, <span>en clair.</span></h1>
        <p>Découvre les buckets, objets, clés, classes, la durabilité et la disponibilité d’Amazon S3. EBS et EFS servent uniquement de comparaison.</p>
      </header>

      <motion.section
        className="course-block"
        aria-labelledby="course-why"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <header className="course-heading">
          <span className="section-index">01 / POURQUOI S3 ?</span>
          <h2 id="course-why">Le stockage classique a ses limites.</h2>
        </header>
        <div className="course-content">
          <div className="problem-grid">
            {classicProblems.map((item, index) => (
              <article className="problem-card" key={item.title}>
                <span className="problem-icon">{['▤', '⚡', '$', '⚙'][index]}</span>
                <span className="feature-no">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <div className="answer-strip">
            <span>LA RÉPONSE AMAZON S3 :</span>
            <p>Stockage d’objets à la demande · Capacité élastique · Résilience gérée par AWS · Paiement selon l’usage</p>
          </div>
        </div>
      </motion.section>

      <motion.section
        className="course-block"
        aria-labelledby="course-storage"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <header className="course-heading">
          <span className="section-index">02 / S3 FACE AUX AUTRES SERVICES</span>
          <h2 id="course-storage">Amazon S3 et les autres stockages.</h2>
        </header>
        <div className="course-content">
          <div className="storage-type-grid">
            {storageTypes.map((type) => (
              <article key={type.id} className={`storage-type-card ${type.color}`}>
                <div className="type-icon" aria-hidden="true">{type.icon}</div>
                <span className="type-subtitle">{type.subtitle}</span>
                <h3>{type.name}</h3>
                <p>{type.description}</p>
              </article>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        className="course-block"
        aria-labelledby="course-structure"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <header className="course-heading">
          <span className="section-index">03 / STRUCTURE D’UN OBJET S3</span>
          <h2 id="course-structure">Un bucket contient des objets.</h2>
        </header>
        <div className="course-content">
          <div className="s3-structure">
            <div className="s3-structure-bucket">
              <div className="s3-structure-bucket-head">
                <strong>mon-bucket</strong>
                <small>Contient plusieurs objets</small>
              </div>
              <div className="s3-structure-object">
                <div className="s3-structure-object-head">
                  <span>OBJET S3</span>
                  <strong>Un fichier et ses informations</strong>
                </div>
                <div className="s3-object-components">
                  <article className="s3-object-part s3-object-key">
                    <h3>CLÉ</h3>
                    <code>photos/2026/vacances.jpg</code>
                    <p>Nom complet qui identifie l’objet dans le bucket. Les « / » ne créent pas de vrais dossiers.</p>
                  </article>
                  <article className="s3-object-part">
                    <h3>DONNÉES</h3>
                    <p>Le contenu du fichier : image, vidéo, document, etc.</p>
                  </article>
                  <article className="s3-object-part">
                    <h3>MÉTADONNÉES</h3>
                    <p>Informations comme le type de contenu ou des attributs personnalisés.</p>
                  </article>
                  <article className="s3-object-part">
                    <h3>VERSION ID</h3>
                    <p>Présent si le versionnage est activé sur le bucket.</p>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        className="course-block"
        aria-labelledby="course-reliability"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <header className="course-heading">
          <span className="section-index">04 / PROTÉGER LES OBJETS S3</span>
          <h2 id="course-reliability">Durabilité ≠ disponibilité.</h2>
        </header>
        <div className="course-content">
          <div className="reliability-grid">
            <article className="metric-card">
              <span className="metric-label">DURABILITÉ · S3 STANDARD</span>
              <div className="metric-stat">
                <strong>99,999999999<span> %</span></strong>
              </div>
              <div className="metric-explanation">
                <h3>Mon fichier sera-t-il toujours là dans le futur ?</h3>
                <p>« 11 neuf » : pour 10 millions d’objets, on estime environ une perte tous les 10 000 ans. La réplication sur plusieurs disques et plusieurs AZ protège les données.</p>
              </div>
            </article>
            <article className="metric-card availability">
              <span className="metric-label">DISPONIBILITÉ · S3 STANDARD</span>
              <div className="metric-stat">
                <strong>99,99<span> %</span></strong>
              </div>
              <div className="metric-explanation">
                <h3>Puis-je lire mon fichier maintenant ?</h3>
                <p>La disponibilité décrit la possibilité d’accéder au service à un moment donné ; elle est distincte du risque de perte des données.</p>
              </div>
            </article>
          </div>
        </div>
      </motion.section>

      <motion.section
        className="course-block"
        aria-labelledby="course-classes"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <header className="course-heading">
          <span className="section-index">05 / LES CLASSES S3</span>
          <h2 id="course-classes">Range au bon endroit.</h2>
        </header>
        <div className="course-content">
          <div className="class-context">
            <span>AMAZON S3 · CLASSES DE STOCKAGE</span>
            <p>Le comparatif ci-dessous présente les classes S3. Le <b>99,99 % de disponibilité présenté juste au-dessus correspond à S3 Standard</b> ; chaque classe a son propre taux. La durabilité reste identique pour toutes : 11 neuf.</p>
          </div>
          <div className="class-table-wrap">
            <table className="class-table">
              <thead>
                <tr>
                  <th scope="col">Classe et usage</th>
                  <th scope="col">Prix</th>
                  <th scope="col">Disponibilité</th>
                  <th scope="col">Accès et frais</th>
                </tr>
              </thead>
              <tbody>
                {storageClasses.map((storageClass) => (
                  <tr key={storageClass.id} className="class-table-row">
                    <th scope="row" className="class-table-identity">
                      <div className="class-identity">
                        <span className="class-dot" aria-hidden="true" />
                        <span className="class-name" title={storageClass.name}>{storageClass.name}</span>
                      </div>
                      <span className="class-usage" title={storageClass.use}>{storageClass.use}</span>
                    </th>
                    <td>
                      <div className="class-price">
                        <span className="class-price-value">{formatPrice(storageClass.price, storageClass.priceRangeEnd)}</span>
                        <small>{storageClass.priceUnit}</small>
                      </div>
                    </td>
                    <td>
                      <span
                        className="class-detail-value"
                        title={storageClass.availability}
                      >
                        {storageClass.availability}
                      </span>
                    </td>
                    <td>
                      <div className="class-detail-row">
                        <strong className="class-detail-value" title={storageClass.retrieval}>{storageClass.retrieval}</strong>
                      </div>
                      <div className="class-detail-row">
                        <strong className="class-detail-value" title={storageClass.retrievalFee}>{storageClass.retrievalFee}</strong>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="class-grid">
            {storageClasses.map((storageClass) => (
              <article key={storageClass.id} className={`class-card ${storageClass.color}`}>
                <div className="class-identity">
                  <span className="class-dot" aria-hidden="true" />
                  <span className="class-name" title={storageClass.name}>{storageClass.name}</span>
                </div>
                <p className="class-usage" title={storageClass.use}>{storageClass.use}</p>
                <div className="class-price">
                  <span className="class-price-value">{formatPrice(storageClass.price, storageClass.priceRangeEnd)}</span>
                  <small>{storageClass.priceUnit}</small>
                </div>
                <div className="class-details">
                  <div className="class-detail-row">
                    <span>Disponibilité</span>
                    <strong className="class-detail-value" title={storageClass.availability}>{storageClass.availability}</strong>
                  </div>
                  <div className="class-detail-row">
                    <span>Accès</span>
                    <strong className="class-detail-value" title={storageClass.retrieval}>{storageClass.retrieval}</strong>
                  </div>
                  <div className="class-detail-row">
                    <span>Récupération</span>
                    <strong className="class-detail-value" title={storageClass.retrievalFee}>{storageClass.retrievalFee}</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="durability-note">
            <p><b>À retenir :</b> toutes les classes ont la même durabilité (99,999999999 %). Ce qui change : le prix, la vitesse de récupération et la disponibilité.</p>
          </div>
        </div>
      </motion.section>

      <motion.section
        className="course-block lifecycle-block"
        aria-labelledby="course-lifecycle"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <header className="course-heading">
          <span className="section-index">06 / CYCLE DE VIE S3</span>
          <h2 id="course-lifecycle">Automatiser le tri des objets S3.</h2>
        </header>
        <div className="course-content">
          <div className="lifecycle-panel">
            <div className="lifecycle-step"><span>JOUR 0</span><b>STANDARD</b><i>📦</i><small>Accès fréquent</small></div>
            <span className="lifecycle-arrow" aria-hidden="true">→</span>
            <div className="lifecycle-step"><span>APRÈS 30 JOURS</span><b>STANDARD-IA</b><i>🧊</i><small>Accès rare</small></div>
            <span className="lifecycle-arrow" aria-hidden="true">→</span>
            <div className="lifecycle-step"><span>APRÈS 90 JOURS</span><b>GLACIER</b><i>❄</i><small>Archive</small></div>
          </div>
          <div className="lifecycle-details">
            <p>Applique la règle à tout un bucket ou cible certains objets avec un préfixe comme <code>logs/</code> ou des tags.</p>
            <p><b>S3 ne mesure pas les accès.</b> Il utilise un délai en jours comme repère. Si l’usage est imprévisible, Intelligent-Tiering s’adapte seul.</p>
          </div>
        </div>
      </motion.section>

      <footer className="course-end">
        <div>
          <span className="eyebrow">À TOI DE JOUER</span>
          <h2>La théorie, c’est fait.<br />Place à la pratique.</h2>
        </div>
        <Link to="/jeux"><PixelButton>Voir les mini-jeux <span>↗</span></PixelButton></Link>
      </footer>
    </div>
  )
}
