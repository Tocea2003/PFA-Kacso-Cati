import { limbi } from '../data/content.js'
import { linkLimba, useLimba, useTexte } from '../limba.jsx'

// Linkuri obisnuite catre pagina fiecarei limbi, ca sa mearga si fara JS si sa
// poata fi urmate de motoarele de cautare.
// Sectiunea in care se afla cititorul, ca pagina tradusa sa se deschida tot acolo.
function sectiuneaCurenta() {
  const sectiuni = [...document.querySelectorAll('main > section[id]')]
  const curenta = sectiuni.findLast((s) => s.getBoundingClientRect().top <= window.innerHeight / 3)
  return !curenta || curenta.id === 'top' ? '' : `#${curenta.id}`
}

export default function SelectorLimba() {
  const curenta = useLimba()
  const { ui } = useTexte()

  return (
    <nav className="selector-limba" aria-label={ui.limba}>
      {limbi.map((l) => (
        <a
          key={l.cod}
          href={linkLimba(l.cod)}
          onClick={(e) => {
            e.currentTarget.hash = sectiuneaCurenta()
          }}
          hrefLang={l.cod}
          lang={l.cod}
          aria-label={`${l.cod.toUpperCase()} – ${l.nume}`}
          title={l.nume}
          aria-current={l.cod === curenta ? 'page' : undefined}
        >
          {l.cod.toUpperCase()}
        </a>
      ))}
    </nav>
  )
}
