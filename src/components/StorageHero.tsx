import { useEffect, useRef, useState } from 'react'
import { Clerk, Customer } from './Sprites'

const shelfIcons = [
  { kind: 'photo', path: 'M4 4h16v16H4zM4 9l11 11M4 15l5 5M9 4l11 11M15 4l5 5' },
  { kind: 'document', path: 'M4 4h16v16H4zM4 9h16M4 14h16' },
  { kind: 'music', path: 'M6 16H3v4h5v-9l10-3v5h-4v5h6V3L6 7zM8 8l10-3v1L8 9z' },
  { kind: 'video', path: 'M4 2l18 10L4 22z' },
  { kind: 'folder', path: 'M3 6h21l-3 14H0z' },
]

const routes = [50, 150, 250, 350, 450]

export function StorageHero() {
  const scene = useRef<HTMLDivElement>(null)
  const animation = useRef<gsap.core.Timeline | null>(null)
  const [motion, setMotion] = useState<'playing' | 'paused' | null>(null)

  useEffect(() => {
    const shop = scene.current
    if (!shop) return

    let disposed = false
    let revertAnimation: (() => void) | undefined

    void import('gsap').then(({ gsap }) => {
      if (disposed) return

      const media = gsap.matchMedia()
      revertAnimation = () => media.revert()

      media.add('(prefers-reduced-motion: no-preference)', () => {
        const loop = gsap.timeline()
        animation.current = loop
        setMotion('playing')

        loop
          .to('.hero-cloud-icon', { y: -8, duration: 1.45, ease: 'sine.inOut', repeat: -1, yoyo: true }, 0)
          .to('.hero-customers .customer', {
            y: -3,
            duration: 0.55,
            ease: 'steps(3)',
            stagger: { each: 0.24, repeat: -1, yoyo: true, repeatDelay: 0.42 },
          }, 0)

        const icons = shop.querySelectorAll('.hero-shelf > span')
        shop.querySelectorAll('.hero-packet').forEach((packet, index) => {
          const transfer = gsap.timeline({ repeat: -1 })
            .set(packet, { opacity: 1 })
            .fromTo(packet, { attr: { 'stroke-dashoffset': 100 } }, {
              attr: { 'stroke-dashoffset': 0 }, duration: 1.65, ease: 'none', immediateRender: false,
            })
            .set(packet, { opacity: 0 })
            .to(icons[index], { y: -6, duration: 0.18, repeat: 1, yoyo: true, ease: 'power1.inOut' }, '<')

          loop.add(transfer, index * 0.24)
        })

        return () => {
          animation.current = null
          if (!disposed) setMotion(null)
        }
      }, shop)
    }, () => {
      // The shop is already visible if the animation bundle cannot load.
    })

    return () => {
      disposed = true
      revertAnimation?.()
    }
  }, [])

  function toggleAnimation() {
    const loop = animation.current
    if (!loop) return
    const pause = !loop.paused()
    loop.paused(pause)
    setMotion(pause ? 'paused' : 'playing')
  }

  return (
    <div ref={scene} className="hero-scene">
      <div className="hero-artwork" role="img" aria-label="Des fichiers circulent entre le cloud et les rayons d’une boutique Amazon S3 en pixel art.">
        <div className="hero-cloud">
          <svg className="hero-cloud-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path fill="currentColor" d="M1 13h2v-2h3V8h3V6h5v2h4v2h3v3h2v4h-2v2H3v-2H1z" />
            <path fill="#ffd18b" d="M6 11V8h3V6h5v2H9v3z" />
          </svg>
          <b>TES FICHIERS,<br />BIEN GARDÉS</b>
        </div>
        <svg className="hero-transfer" viewBox="0 0 500 58" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          {routes.map((x, index) => {
            const start = 210 + index * 20
            const path = `M${start} 1v12L${x} 44v13`
            return (
              <g key={x}>
                <path className="hero-transfer-track" d={path} />
                <path className="hero-packet" d={path} pathLength="100" strokeDasharray="7 93" opacity="0" />
              </g>
            )
          })}
        </svg>
        <div className="hero-shelf" aria-hidden="true">
          {shelfIcons.map(({ kind, path }) => (
            <span key={kind}>
              <svg viewBox="0 0 24 24" focusable="false">
                {kind === 'photo' || kind === 'document'
                  ? <path d={path} fill="none" stroke="currentColor" strokeWidth="2" />
                  : <path d={path} fill="currentColor" fillRule="evenodd" />}
              </svg>
            </span>
          ))}
        </div>
        <div className="shop-counter">
          <div className="hero-clerk"><Clerk /></div>
          <div className="hero-customers">
            <Customer color="blue" />
            <Customer color="violet" />
            <Customer color="pink" />
          </div>
          <div className="shop-sign">AMAZON S3</div>
        </div>
      </div>
      {motion && (
        <button className="hero-motion-toggle" type="button" onClick={toggleAnimation}>
          <span aria-hidden="true">{motion === 'paused' ? '▶' : 'Ⅱ'}</span>
          {motion === 'paused' ? 'Reprendre l’animation' : 'Mettre en pause'}
        </button>
      )}
    </div>
  )
}
