import { PixelButton } from '../components/PixelButton'
import { Link } from 'react-router-dom'

export function AboutPage() {
  return <div className="content-page about-page"><section className="page-intro"><span className="eyebrow">À PROPOS · USTHB</span><h1>Le cloud, <span>ensemble.</span></h1><p>Un projet éducatif fait avec curiosité par la prochaine génération de builders.</p></section>
    <section className="about-card"><div className="about-emblem">aws<span>✳</span></div><div><span className="section-index">AWS STUDENT BUILDER GROUP</span><h2>La tech s’apprend<br />en construisant.</h2><p>Nous sommes l’AWS Student Builder Group at USTHB. Notre mission : rendre les technologies cloud plus accessibles grâce à des expériences créatives, pratiques et ouvertes à toutes et à tous.</p><p>Cette boutique interactive transforme les concepts de stockage AWS en petites expériences pour apprendre à son rythme — sans connexion à un vrai compte AWS.</p><Link to="/jeux"><PixelButton>Découvrir les jeux <span>↗</span></PixelButton></Link></div></section>
  </div>
}
