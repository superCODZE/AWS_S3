import { Link, NavLink } from 'react-router-dom'

export function Header() {
  return (
    <header className="site-header">
      <Link to="/" className="brand" aria-label="AWS S3, accueil">
        <span className="brand-aws">aws</span><span className="brand-arrow" aria-hidden="true" />
        <span className="brand-bars" aria-hidden="true"><i /><i /><i /></span>
      </Link>
      <nav className="main-nav" aria-label="Navigation principale">
        <NavLink to="/cours">Le cours</NavLink>
        <NavLink to="/jeux">Les jeux <span className="nav-new">4</span></NavLink>
        <NavLink to="/a-propos">À propos</NavLink>
      </nav>
      <span className="header-tag">LE CLOUD, EN JEU</span>
    </header>
  )
}
