import { Link, NavLink } from 'react-router-dom'
import './Footer.css'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-identity">
          <Link to="/" className="footer-brand" reloadDocument>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path fill="currentColor" d="M2 13h3V9h4V5h6v4h4v4h3v6H2z" />
              <path fill="#ffd18b" d="M9 5h6v2h-4v4H9z" />
            </svg>
            <span>AWS Student Builder Group <b>· USTHB</b></span>
          </Link>
          <p>Un projet étudiant pour apprendre Amazon S3.</p>
        </div>

        <nav className="footer-nav" aria-label="Navigation de pied de page">
          <NavLink to="/cours" reloadDocument>Le cours</NavLink>
          <NavLink to="/jeux" reloadDocument>Les jeux</NavLink>
          <NavLink to="/a-propos" reloadDocument>À propos</NavLink>
        </nav>

        <a className="footer-top" href="#page-top">
          <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <path d="M3 8l5-5 5 5M8 3v10" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          Retour en haut
        </a>
      </div>
    </footer>
  )
}
