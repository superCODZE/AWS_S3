import { Link } from 'react-router-dom'
import { LearningArtwork } from '../components/LearningArtwork'
import './GamesPage.css'

const games = [
  {
    id: 'boutique',
    artwork: 'shop',
    title: 'La Boutique S3',
    description: 'Range les objets sur les rayons selon leur fréquence d’accès.',
    format: 'Simulation de stockage',
    action: 'Ouvrir la boutique',
  },
  {
    id: 'quiz',
    artwork: 'quiz',
    title: 'Quelle classe choisir ?',
    description: 'Pour chaque situation, choisis la classe de stockage adaptée.',
    format: 'Quiz · 8 questions',
    action: 'Lancer le quiz',
  },
] as const

export function GamesPage() {
  return (
    <div className="content-page games-page">
      <header className="arcade-intro">
        <h1>La salle de <span>jeu.</span></h1>
        <p>Entraîne-toi à ranger des objets et à choisir une classe de stockage S3. Aucun compte AWS n’est nécessaire.</p>
      </header>

      <ul className="arcade-grid" role="list">
        {games.map(({ id, artwork, title, description, format, action }) => (
          <li key={id}>
            <Link className="arcade-game" to={`/jeux/${id}`} reloadDocument>
              <div className="arcade-preview"><LearningArtwork kind={artwork} /></div>
              <div className="arcade-game-copy">
                <span className="arcade-format">{format}</span>
                <h2>{title}</h2>
                <p>{description}</p>
                <span className="arcade-action">
                  <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                    <path d="M4 2l10 6-10 6z" fill="currentColor" />
                  </svg>
                  {action}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
