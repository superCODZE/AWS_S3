import { useEffect, useRef } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import './Header.css'

const navigation = [
  { to: '/cours', label: 'Le cours', icon: 'M1 2h5l2 2 2-2h5v11h-5l-2 2-2-2H1zM8 4v11' },
  { to: '/jeux', label: 'Les jeux', icon: 'M3 4h10l2 3v5h-3l-2-2H6l-2 2H1V7zM5 6v4M3 8h4m4-1h1m1 2h1' },
  { to: '/a-propos', label: 'À propos', icon: 'M5 1h6l4 4v6l-4 4H5l-4-4V5zM8 7v5M8 4v1' },
]

export function Header() {
  const headerRef = useRef<HTMLElement>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const header = headerRef.current
    if (!header) return

    let lastY = Math.max(0, window.scrollY)
    let travel = 0
    const topThreshold = 8
    header.toggleAttribute('data-scrolled', lastY > topThreshold)
    header.removeAttribute('data-scroll-hidden')

    const updateHeader = () => {
      const y = Math.max(0, window.scrollY)
      const delta = y - lastY
      lastY = y
      if (delta === 0) return

      travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta
      header.toggleAttribute('data-scrolled', y > topThreshold)

      if (y <= topThreshold || travel <= -topThreshold) {
        header.removeAttribute('data-scroll-hidden')
      } else if (y >= header.offsetHeight && travel >= 12) {
        header.setAttribute('data-scroll-hidden', '')
      }
    }

    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [pathname])

  return (
    <header ref={headerRef} className="site-header">
      <div className="site-header-inner">
        <NavLink to="/" end className="brand" aria-label="AWS Student Builder Group at USTHB, accueil">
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
          <span className="brand-label">AWS <span aria-hidden="true">/</span> USTHB</span>
        </NavLink>
        <nav className="main-nav" aria-label="Navigation principale">
          {navigation.map(({ to, label, icon }) => (
            <NavLink to={to} key={to}>
              <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                <path d={icon} fill="none" stroke="currentColor" strokeWidth="1.4" />
              </svg>
              {label}
            </NavLink>
          ))}
        </nav>
        <span className="header-tag">LE CLOUD, EN JEU</span>
      </div>
    </header>
  )
}
