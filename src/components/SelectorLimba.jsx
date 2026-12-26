import { limbi } from '../data/content.js'
import { linkLimba, useLimba, useTexte } from '../limba.jsx'

// Linkuri obisnuite catre pagina fiecarei limbi, ca sa mearga si fara JS si sa
// poata fi urmate de motoarele de cautare.
export default function SelectorLimba() {
  const curenta = useLimba()
  const { ui } = useTexte()

  return (
    <nav className="selector-limba" aria-label={ui.limba}>
      {limbi.map((l) => (
        <a
          key={l.cod}
          href={linkLimba(l.cod)}
          hrefLang={l.cod}
          lang={l.cod}
          aria-label={l.nume}
          title={l.nume}
          aria-current={l.cod === curenta ? 'page' : undefined}
        >
          {l.cod.toUpperCase()}
        </a>
      ))}
    </nav>
  )
}
