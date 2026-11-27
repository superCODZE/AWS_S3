import { Link, NavLink } from 'react-router-dom'

export function Header() {
  return (
    <header className="site-header">
      <Link to="/" className="brand" aria-label="AWS Student Builder Group at USTHB, accueil">
        <svg className="brand-chip" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path
            fill="currentColor"
            d="M8 1h2v5H8z M14 1h2v5h-2z M8 18h2v5H8z M14 18h2v5h-2z M1 8h5v2H1z M1 14h5v2H1z M18 8h5v2h-5z M18 14h5v2h-5z"
          />
          <path
            fill="currentColor"
            fillRule="evenodd"
            d="M6 6h12v12H6z M9 9v6h6V9z"
          />
        </svg>
        <span className="brand-label">AWS - USTHB</span>
      </Link>
      <nav className="main-nav" aria-label="Navigation principale">
        <NavLink to="/cours">Le cours</NavLink>
        <NavLink to="/jeux">Les jeux <span className="nav-new">3</span></NavLink>
        <NavLink to="/a-propos">À propos</NavLink>
      </nav>
      <span className="header-tag">LE CLOUD, EN JEU</span>
    </header>
  )
}
