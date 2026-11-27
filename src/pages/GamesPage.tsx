import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const games = [
  { id: 'boutique', number: '01', title: 'La Boutique S3', text: 'Range les objets selon leur fréquence d’accès. Seras-tu plus rapide que le cloud ?', icon: '▦', color: 'orange', stat: 'GESTION DE STOCK' },
  { id: 'bucket-builder', number: '02', title: 'Bucket Builder', text: 'Dépose un fichier, choisis sa clé et découvre ce qu’est vraiment un objet S3.', icon: '▱', color: 'blue', stat: 'CLÉS & OBJETS' },
  { id: 'quiz', number: '03', title: 'Quelle classe choisir ?', text: '8 scénarios, 7 classes de stockage. Choisis la classe qui correspond à l’usage.', icon: '◈', color: 'purple', stat: 'QUIZ · 8 QUESTIONS' },
  { id: 'durability', number: '04', title: 'Durabilité vs Disponibilité', text: 'Une panne, une AZ inaccessible… sauras-tu différencier ces deux notions ?', icon: '✳', color: 'green', stat: '2 ÉVÉNEMENTS' },
]

export function GamesPage() {
  return <div className="content-page games-page">
    <section className="page-intro"><span className="eyebrow">LA SALLE DE JEU · 4 EXPÉRIENCES</span><h1>Apprendre en <span>jouant.</span></h1><p>Pas de compte AWS, pas de risque. Juste toi, quelques objets et une bonne dose de curiosité.</p></section>
    <div className="games-grid">{games.map((game, index) => <motion.article key={game.id} className={`game-card ${game.color}`} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }}><Link to={`/jeux/${game.id}`} aria-label={`Jouer à ${game.title}`}><span className="game-number">{game.number} / 04</span><div className="game-illustration"><span className="game-orbit">✳</span><span className="game-icon">{game.icon}</span><span className="game-spark">✦</span></div><div className="game-card-copy"><span className="game-stat">{game.stat}</span><h2>{game.title}</h2><p>{game.text}</p><span className="game-link">LANCER LE JEU <b>↗</b></span></div></Link></motion.article>)}</div>
  </div>
}
