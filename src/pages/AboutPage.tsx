import { Link } from 'react-router-dom'

export function AboutPage() {
  return (
    <div className="content-page about-page">
      <section className="about-layout" aria-labelledby="about-title">
        <div className="about-copy">
          <span className="section-index">AWS STUDENT BUILDER GROUP · USTHB</span>
          <h1 id="about-title">Apprendre <span>en construisant.</span></h1>
          <p>À l’USTHB, notre groupe étudiant rend le cloud plus accessible avec des expériences pratiques, ouvertes à toutes et à tous.</p>
          <p>Ce projet te permet d’explorer le stockage Amazon S3 à ton rythme, avec un cours, une boutique simulée et un quiz. Aucun compte AWS n’est nécessaire.</p>
          <Link className="pixel-button primary" to="/jeux">
            Découvrir les jeux
          </Link>
        </div>
        <svg className="about-artwork" viewBox="0 0 460 278" aria-hidden="true" focusable="false">
          <path d="M230 101v33M103 173v-38h254v38m-127-39v39" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5 6" opacity=".55" />
          <path d="M184 37h18V24h11v13h34V24h11v13h18v18h13v11h-13v15h13v11h-13v18h-18v13h-11v-13h-34v13h-11v-13h-18V92h-13V81h13V66h-13V55h13z" fill="#28364c" stroke="currentColor" strokeWidth="3" />
          <path d="M204 74h6v-8h10V56h17v10h11v8h8v14h-52z" fill="currentColor" />
          <path d="M220 56h17v5h-12v9h-5z" fill="#ffd18b" />
          <path d="M213 132h9v5h-9zm138 18h6v6h-6zm-251-9h6v6h-6z" fill="currentColor" />
          {[103, 230, 357].map((x) => (
            <g key={x} transform={`translate(${x - 48} 0)`}>
              <path d="M0 172h96v63H0zM-8 242H104v6H-8z" fill="#0f1827" stroke="currentColor" strokeWidth="2" />
              <path d="M8 180h80v46H8z" fill="#26364d" />
              <path d="M40 235h16v7H40z" fill="currentColor" />
              <path d="M8 180h80v4H8z" fill="#516580" />
            </g>
          ))}
          <path d="m87 197-9 7 9 7m31-14 9 7-9 7m-12-17-7 20M208 198h44l-3 15h-38zm-2-4h48m88 10 10 8 17-18" fill="none" stroke="currentColor" strokeWidth="3" />
          <path d="M36 140h4v4h-4zm88-82h5v5h-5zm206 36h4v4h-4zm91 40h5v5h-5z" fill="currentColor" opacity=".42" />
        </svg>
      </section>
    </div>
  )
}
