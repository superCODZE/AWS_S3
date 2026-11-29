import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import './NotFoundPage.css'

export function NotFoundPage() {
  const heading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const title = document.title
    document.title = 'Page introuvable · Amazon S3'
    window.scrollTo({ top: 0, behavior: 'instant' })
    heading.current?.focus({ preventScroll: true })
    return () => { document.title = title }
  }, [])

  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <div>
        <span className="not-found-code">ERREUR 404</span>
        <h1 id="not-found-title" ref={heading} tabIndex={-1}>Page introuvable.</h1>
        <p>L’adresse a peut-être changé. Reviens à l’accueil ou reprends le cours Amazon S3.</p>
        <div className="not-found-actions">
          <Link className="pixel-button primary" to="/">Retour à l’accueil</Link>
          <Link className="pixel-button secondary" to="/cours">Voir le cours</Link>
        </div>
      </div>
      <svg className="not-found-artwork" viewBox="0 0 360 225" aria-hidden="true" focusable="false">
        <path d="M60 198h240v7H60z" fill="#0e1725" />
        <path d="M89 90h182l-11 96-12 12H112l-12-12z" fill="#27364c" stroke="currentColor" strokeWidth="3" />
        <path d="M83 84h194v13H83z" fill="currentColor" />
        <path d="M97 87h166v4H97z" fill="#ffd18b" />
        <path d="M121 114h118v62H121z" fill="#182336" stroke="#687b97" strokeWidth="2" />
        <path d="M151 139h58m-29-15v30" stroke="#4d607b" strokeWidth="2" opacity=".65" />
        <path d="M156 31h48v35h-48z" fill="#223148" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M180 70v12M134 49H80m146 0h54" stroke="currentColor" strokeWidth="2" strokeDasharray="3 5" opacity=".55" />
        <path d="M55 105h5v5h-5zm240 10h6v6h-6zM115 38h4v4h-4zm127 22h4v4h-4z" fill="currentColor" opacity=".6" />
      </svg>
    </section>
  )
}
