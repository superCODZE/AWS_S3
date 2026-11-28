import { Link } from 'react-router-dom'

export function AboutPage() {
  return (
    <div className="content-page about-page">
      <section className="about-layout" aria-labelledby="about-title">
        <div className="about-copy">
          <span className="section-index">AWS STUDENT BUILDER GROUP</span>
          <h1 id="about-title">La tech s’apprend<br />en construisant.</h1>
          <p>Nous sommes l’AWS Student Builder Group at USTHB. Notre mission : rendre les technologies cloud plus accessibles grâce à des expériences créatives, pratiques et ouvertes à toutes et à tous.</p>
          <p>Cette boutique interactive transforme les concepts de stockage AWS en petites expériences pour apprendre à son rythme — sans connexion à un vrai compte AWS.</p>
          <Link className="pixel-button primary" to="/jeux">
            Découvrir les jeux <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </div>
  )
}
