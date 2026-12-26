import { useEffect, useState } from 'react'
import { contact } from '../data/content.js'
import { useTexte } from '../limba.jsx'
import { useProgresScroll } from '../hooks/animatii.js'
import { IconCheck } from './Icons.jsx'
import SelectorLimba from './SelectorLimba.jsx'

// Ancorele sectiunilor; textul fiecareia vine din `ui.nav`.
const sectiuni = ['servicii', 'experienta', 'despre', 'intrebari', 'contact']

export default function Header() {
  const { ui } = useTexte()
  const [meniuDeschis, setMeniuDeschis] = useState(false)
  const [scrollat, setScrollat] = useState(false)
  const progres = useProgresScroll()

  useEffect(() => {
    const laScroll = () => setScrollat(window.scrollY > 20)
    window.addEventListener('scroll', laScroll, { passive: true })
    laScroll()
    return () => window.removeEventListener('scroll', laScroll)
  }, [])

  return (
    <header className={`header ${scrollat ? 'is-scrolled' : ''}`}>
      <div className="container header__inner">
        <a href="#top" className="header__logo" onClick={() => setMeniuDeschis(false)}>
          <span className="header__logo-badge">
            <IconCheck style={{ color: 'var(--albastru-accent)' }} />
          </span>
          <span>
            {contact.nume}
            <small>{ui.logoSubtitlu}</small>
          </span>
        </a>

        <nav
          id="meniu-principal"
          className={`header__nav ${meniuDeschis ? 'is-open' : ''}`}
          aria-label={ui.meniu}
        >
          {sectiuni.map((id) => (
            <a key={id} href={`#${id}`} onClick={() => setMeniuDeschis(false)}>
              {ui.nav[id]}
            </a>
          ))}
        </nav>

        <SelectorLimba />

        <a className="btn btn--primar header__cta" href="#contact">
          {ui.cereOferta}
        </a>

        <button
          className="header__toggle"
          type="button"
          aria-label={meniuDeschis ? ui.meniuInchide : ui.meniuDeschide}
          aria-controls="meniu-principal"
          aria-expanded={meniuDeschis}
          onClick={() => setMeniuDeschis((v) => !v)}
        >
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
        </button>
      </div>

      <div
        className="header__progres"
        style={{ width: `${progres * 100}%` }}
        aria-hidden="true"
      />
    </header>
  )
}
