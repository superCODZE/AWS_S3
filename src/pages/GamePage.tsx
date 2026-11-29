import { Link, useParams } from 'react-router-dom'
import { PixelButton } from '../components/PixelButton'
import { ShopGame } from '../games/ShopGame'
import { StorageClassQuiz } from '../games/StorageClassQuiz'
import { NotFoundPage } from './NotFoundPage'

const gameInfo = {
  boutique: { title: 'Boutique S3', subtitle: 'La fréquence d’accès décide où ranger tes objets.', component: <ShopGame /> },
  quiz: { title: 'Quelle classe choisir ?', subtitle: '8 situations concrètes, 7 classes possibles.', component: <StorageClassQuiz /> },
}

export function GamePage() {
  const { game } = useParams()
  if (!game || !Object.hasOwn(gameInfo, game)) return <NotFoundPage />
  const info = gameInfo[game as keyof typeof gameInfo]
  return <div className="content-page game-page"><section className="page-intro game-intro"><h1>{info.title}{game !== 'boutique' && <span>.</span>}</h1>{game !== 'boutique' && <p>{info.subtitle}</p>}</section>{info.component}<div className="game-footer-nav"><Link to="/cours">Besoin d’un rappel ? Voir le cours <span>↗</span></Link><Link to="/jeux">← RETOUR AUX JEUX</Link></div><div className="simulated-notice">◉ SIMULATION PÉDAGOGIQUE — AUCUNE CONNEXION AWS</div>{game === 'boutique' && <Link to="/jeux" className="back-link shop-return-bottom">← RETOUR AUX JEUX</Link>}<PixelButton className="sr-only-focusable" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} variant="plain">Retour en haut</PixelButton></div>
}
