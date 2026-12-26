import { contact } from '../data/content.js'
import { useTexte } from '../limba.jsx'

export default function Footer() {
  const t = useTexte()
  const an = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div>
            <div className="footer__logo">
              {contact.nume}
              <small>PFA — {t.contact.descriereScurta}</small>
            </div>
            <div className="footer__valori">
              {t.valori.map((v) => (
                <span key={v}>{v}</span>
              ))}
            </div>
          </div>

          <div className="footer__contact">
            <div>
              <a href={`tel:+${contact.telefonWhatsApp}`}>{t.contact.telefon}</a>
            </div>
            <div>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </div>
            <div>{t.contact.adresa}</div>
            <div className="footer__oficial">
              {t.ui.contact.cui} {contact.cui} • {t.ui.contact.inregistrata} {t.contact.inregistrata}
            </div>
          </div>
        </div>

        <div className="footer__jos">
          © {an} {contact.nume} — {t.contact.titulatura}. {t.ui.drepturi}
          <br />
          {t.ui.confidentialitate}
        </div>
      </div>
    </footer>
  )
}
