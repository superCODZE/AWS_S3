import { Link, Navigate, useParams } from 'react-router-dom'
import { PixelButton } from '../components/PixelButton'
import { ShopGame } from '../games/ShopGame'
import { BucketBuilder } from '../games/BucketBuilder'
import { StorageClassQuiz } from '../games/StorageClassQuiz'
import { DurabilityGame } from '../games/DurabilityGame'

const gameInfo = {
  boutique: { title: 'La Boutique S3', subtitle: 'La fréquence d’accès décide où ranger tes objets.', component: <ShopGame /> },
  'bucket-builder': { title: 'Bucket Builder', subtitle: 'Un bucket, une clé, un objet. À toi de construire.', component: <BucketBuilder /> },
  quiz: { title: 'Quelle classe choisir ?', subtitle: '8 situations concrètes, 7 classes possibles.', component: <StorageClassQuiz /> },
  durability: { title: 'Durabilité vs Disponibilité', subtitle: 'Les données sont-elles là ? Et accessibles maintenant ?', component: <DurabilityGame /> },
}

export function GamePage() {
  const { game } = useParams()
  if (!game || !(game in gameInfo)) return <Navigate to="/jeux" replace />
  const info = gameInfo[game as keyof typeof gameInfo]
  return <div className="content-page game-page"><Link to="/jeux" className="back-link">← RETOUR AUX JEUX</Link><section className="page-intro game-intro"><span className="eyebrow">MINI-JEU · SIMULATION LOCALE</span><h1>{info.title}<span>.</span></h1><p>{info.subtitle}</p></section>{info.component}<div className="game-footer-nav"><Link to="/cours">Besoin d’un rappel ? Voir le cours <span>↗</span></Link><Link to="/jeux">Choisir un autre jeu <span>↗</span></Link></div><div className="simulated-notice">◉ SIMULATION PÉDAGOGIQUE — AUCUNE CONNEXION AWS</div><PixelButton className="sr-only-focusable" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} variant="plain">Retour en haut</PixelButton></div>
}
