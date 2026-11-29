import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { classicProblems, storageTypes } from '../data/course'
import { storageClasses } from '../data/storageClasses'
import { TopicsArtwork } from '../components/TopicsArtwork'

const courseParts = [
  { title: 'Les fondations', chapters: [
    ['course-why', 'Pourquoi S3 ?'],
    ['course-storage', 'Comparer les stockages'],
  ] },
  { title: 'Organiser et protéger', chapters: [
    ['course-structure', 'Buckets et objets'],
    ['course-reliability', 'Durabilité et disponibilité'],
  ] },
  { title: 'Choisir et automatiser', chapters: [
    ['course-classes', 'Classes de stockage'],
    ['course-lifecycle', 'Cycle de vie'],
  ] },
]

const chapters = courseParts.flatMap(({ chapters }) => chapters)

const storageIcons: Record<string, string> = {
  ebs: 'M3 5h18v14H3zM3 14h18M7 17h2m3 0h2M7 9h10',
  efs: 'M2 7h8l2 3h10v10H2zM2 7V4h9l3 3h7v3',
  s3: 'M3 8h18l-2 13H5zM3 8V5h18v3M9 12h6',
}

function ChapterNavigation({ chapter }: { chapter: number }) {
  const previous = chapters[chapter - 1]
  const next = chapters[chapter + 1]

  return (
    <nav className="chapter-navigation" aria-label={`Navigation du chapitre ${chapter + 1}`}>
      {previous && (
        <a className="chapter-previous" href={`#${previous[0]}`}>
          <span>Chapitre précédent</span>
          <strong>{previous[1]}</strong>
        </a>
      )}
      {next && (
        <a className="chapter-next" href={`#${next[0]}`}>
          <span>Chapitre suivant</span>
          <strong>{next[1]}</strong>
        </a>
      )}
    </nav>
  )
}

const priceFormatter = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 4, useGrouping: false })

const formatPrice = (price: number, priceRangeEnd?: number) => (
  priceRangeEnd === undefined
    ? `~${priceFormatter.format(price)}`
    : `${priceFormatter.format(price)} → ${priceFormatter.format(priceRangeEnd)}`
)

export function CoursePage() {
  const reduceMotion = useReducedMotion() ?? false
  const [activeChapter, setActiveChapter] = useState(() =>
    chapters.find(([id]) => `#${id}` === window.location.hash)?.[0] ?? chapters[0][0],
  )

  useEffect(() => {
    const chapter = chapters.find(([id]) => window.location.hash === `#${id}`)
    if (chapter) document.getElementById(chapter[0])?.scrollIntoView({ behavior: 'instant' })

    const headings = chapters
      .map(([id]) => document.getElementById(id))
      .filter((heading) => heading !== null)
    let frame = 0

    function trackChapter() {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        const readingLine = Math.max(145, Math.min(200, window.innerHeight * 0.35))
        const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
        const current = atEnd ? headings.at(-1) : headings.findLast((heading) => heading.getBoundingClientRect().top <= readingLine)
        setActiveChapter(current?.id ?? headings[0]?.id ?? '')
      })
    }

    window.addEventListener('scroll', trackChapter, { passive: true })
    window.addEventListener('resize', trackChapter)
    trackChapter()
    return () => {
      window.removeEventListener('scroll', trackChapter)
      window.removeEventListener('resize', trackChapter)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="content-page course-page">
      <header className="page-intro course-intro">
        <div className="course-intro-copy">
          <span className="eyebrow">COURS AMAZON S3 · 5 MIN DE LECTURE</span>
          <h1>Amazon S3,<br /><span>en clair.</span></h1>
          <p>Apprends comment S3 organise, conserve et archive tes fichiers. Compare le stockage d’objets avec EBS et EFS, puis découvre quand utiliser chaque classe S3.</p>
        </div>
        <TopicsArtwork reduceMotion={reduceMotion} />
      </header>

      <div className="course-reading-layout">
        <nav className="course-chapters" aria-labelledby="course-chapters-title">
          <h2 id="course-chapters-title">Au programme</h2>
          <div className="course-chapter-groups">
            {courseParts.map(({ title, chapters: partChapters }) => (
              <div className="course-chapter-group" key={title}>
                <p>{title}</p>
                <ol>
                  {partChapters.map(([id, label]) => (
                    <li key={id}>
                      <a href={`#${id}`} aria-current={activeChapter === id ? 'location' : undefined}>
                        <span aria-hidden="true">{String(chapters.findIndex(([chapterId]) => chapterId === id) + 1).padStart(2, '0')}</span>
                        {label}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </nav>

        <div className="course-lessons">
          <p className="course-part-label">{courseParts[0].title}</p>
          <section
            className="course-block"
            aria-labelledby="course-why"
          >
            <header className="course-heading">
              <span className="section-index">CHAPITRE 01</span>
              <h2 id="course-why" tabIndex={-1}>Pourquoi utiliser Amazon S3 ?</h2>
              <p>S3 permet d’augmenter la capacité de stockage sans gérer soi-même les disques.</p>
            </header>
            <div className="course-content">
              <div className="problem-grid">
                {classicProblems.map((item, index) => (
                  <article className="problem-card" key={item.title}>
                    <span className="problem-icon" aria-hidden="true">{['▤', 'ϟ', '$', '⚙'][index]}</span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                ))}
              </div>
              <div className="answer-strip">
                <span>Ce que S3 simplifie</span>
                <p>S3 fournit du stockage d’objets à la demande, adapte la capacité à tes besoins et facture selon l’usage. AWS gère la résilience du stockage.</p>
              </div>
            </div>
            <ChapterNavigation chapter={0} />
          </section>

          <section
            className="course-block"
            aria-labelledby="course-storage"
          >
            <header className="course-heading">
              <span className="section-index">CHAPITRE 02</span>
              <h2 id="course-storage" tabIndex={-1}>S3, EBS et EFS</h2>
              <p>Les trois services répondent à des besoins différents. Compare-les par type de stockage et par usage.</p>
            </header>
            <div className="course-content">
              <div className="course-storage-comparison">
                {storageTypes.map((type) => (
                  <article className="course-storage-entry" key={type.id}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                      <path d={storageIcons[type.id]} fill="none" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                    <div>
                      <h3>{type.name}</h3>
                      <span>{type.subtitle}</span>
                    </div>
                    <p>{type.description}</p>
                  </article>
                ))}
              </div>
            </div>
            <ChapterNavigation chapter={1} />
          </section>

          <p className="course-part-label">{courseParts[1].title}</p>
          <section
            className="course-block"
            aria-labelledby="course-structure"
          >
            <header className="course-heading">
              <span className="section-index">CHAPITRE 03</span>
              <h2 id="course-structure" tabIndex={-1}>Buckets, objets et clés</h2>
              <p>Un bucket contient les objets. Chaque objet est identifié par une clé, comme dans l’exemple ci-dessous.</p>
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
            <ChapterNavigation chapter={2} />
          </section>

          <section
            className="course-block"
            aria-labelledby="course-reliability"
          >
            <header className="course-heading">
              <span className="section-index">CHAPITRE 04</span>
              <h2 id="course-reliability" tabIndex={-1}>Durabilité et disponibilité</h2>
              <p>La durabilité concerne la conservation de l’objet. La disponibilité concerne la possibilité d’y accéder.</p>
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
            <ChapterNavigation chapter={3} />
          </section>

          <p className="course-part-label">{courseParts[2].title}</p>
          <section
            className="course-block"
            aria-labelledby="course-classes"
          >
            <header className="course-heading">
              <span className="section-index">CHAPITRE 05</span>
              <h2 id="course-classes" tabIndex={-1}>Choisir une classe de stockage</h2>
              <p>Compare les classes en fonction de la fréquence d’accès et du délai de récupération dont tu as besoin.</p>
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
            <ChapterNavigation chapter={4} />
          </section>

          <section
            className="course-block lifecycle-block"
            aria-labelledby="course-lifecycle"
          >
            <header className="course-heading">
              <span className="section-index">CHAPITRE 06</span>
              <h2 id="course-lifecycle" tabIndex={-1}>Automatiser le cycle de vie</h2>
              <p>Une règle de cycle de vie peut transférer un objet vers une autre classe après un délai donné.</p>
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
            <ChapterNavigation chapter={5} />
          </section>

          <footer className="course-end">
            <div>
              <span className="eyebrow">À TOI DE JOUER</span>
              <h2>La théorie, c’est fait.<br />Place à la pratique.</h2>
            </div>
            <Link className="pixel-button primary" to="/jeux" reloadDocument>Voir les mini-jeux</Link>
          </footer>
        </div>
      </div>
    </div>
  )
}
