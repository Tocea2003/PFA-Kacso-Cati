import { contact, construiesteLinkWhatsApp } from '../data/content.js'
import { useTexte } from '../limba.jsx'
import { IconPhone, IconWhatsApp } from './Icons.jsx'

// Bara fixa de jos, doar pe telefon: apelul si WhatsApp sunt mereu la un tap
// distanta, fara derulare pana la sectiunea de contact.
export default function BaraContact() {
  const t = useTexte()

  return (
    <nav className="bara-contact" aria-label={t.ui.titluri.contact}>
      <a className="btn btn--primar" href={`tel:+${contact.telefonWhatsApp}`}>
        <IconPhone width="18" height="18" aria-hidden="true" />
        {t.ui.suna}
      </a>
      <a
        className="btn btn--wa"
        href={construiesteLinkWhatsApp(t)}
        target="_blank"
        rel="noopener noreferrer"
      >
        <IconWhatsApp width="18" height="18" aria-hidden="true" />
        WhatsApp
      </a>
    </nav>
  )
}
