import { useRef, useState } from 'react'
import { contact, construiesteLinkWhatsApp, construiesteLinkEmail } from '../data/content.js'
import { useTexte } from '../limba.jsx'
import { IconPhone, IconMail, IconPin, IconWhatsApp } from './Icons.jsx'
import AntetSectiune from './AntetSectiune.jsx'
import Reveal from './Reveal.jsx'

export default function Contact() {
  const t = useTexte()
  const { zonaDeservita } = t
  const etichete = t.ui.contact
  const form = t.ui.formular
  const [date, setDate] = useState({ nume: '', email: '', mesaj: '' })
  const [erori, setErori] = useState({})
  const formular = useRef(null)

  function actualizeaza(e) {
    const { name, value } = e.target
    setDate((d) => ({ ...d, [name]: value }))
    if (erori[name]) setErori((er) => ({ ...er, [name]: undefined }))
  }

  function valideaza() {
    const er = {}
    if (!date.nume.trim()) er.nume = form.eroareNume
    if (date.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(date.email.trim()))
      er.email = form.eroareEmail
    if (!date.mesaj.trim()) er.mesaj = form.eroareMesaj
    return er
  }

  function trimite(e) {
    e.preventDefault()
    const er = valideaza()
    const campuriGresite = Object.keys(er)
    if (campuriGresite.length > 0) {
      setErori(er)
      // Duc focusul pe primul camp gresit: altfel, cine completeaza cu
      // tastatura sau cu cititor de ecran nu afla ce anume lipseste.
      formular.current?.elements[campuriGresite[0]]?.focus()
      return
    }
    // Ambele butoane trimit formularul; `value` spune pe ce canal.
    if (e.nativeEvent.submitter?.value === 'email') {
      window.location.href = construiesteLinkEmail(t, date)
      return
    }
    window.open(construiesteLinkWhatsApp(t, date), '_blank', 'noopener,noreferrer')
  }

  const detalii = [
    { icon: <IconPhone />, label: etichete.telefon, val: t.contact.telefon, href: `tel:+${contact.telefonWhatsApp}` },
    { icon: <IconMail />, label: etichete.email, val: contact.email, href: `mailto:${contact.email}` },
    {
      icon: <IconPin />,
      label: etichete.sediu,
      val: t.contact.adresa,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.adresaHarta)}`,
      extern: true,
      titlu: etichete.veziHarta,
    },
  ]

  return (
    <section className="sectiune sectiune--gri" id="contact">
      <div className="container">
        <AntetSectiune numar="06" titlu={t.ui.titluri.contact} subtitlu={etichete.subtitlu} />

        <div className="contact__grid">
          <Reveal className="contact__info" variant="left">
            <h3>{etichete.invitatie}</h3>
            <p>{etichete.intro}</p>

            {detalii.map((d) => (
              <div className="contact-detaliu" key={d.label}>
                <span className="contact-detaliu__icon">{d.icon}</span>
                <div>
                  <div className="contact-detaliu__label">{d.label}</div>
                  {d.href ? (
                    <a
                      className="contact-detaliu__val"
                      href={d.href}
                      title={d.titlu}
                      {...(d.extern
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                    >
                      {d.val}
                    </a>
                  ) : (
                    <div className="contact-detaliu__val">{d.val}</div>
                  )}
                </div>
              </div>
            ))}

            <div className="contact-zona">
              <span>{etichete.zona}</span>
              <p>{zonaDeservita.intro}</p>
              <div className="tag-lista">
                {zonaDeservita.localitati.map((l) => (
                  <span className="tag" key={l}>
                    {l}
                  </span>
                ))}
              </div>
              <p className="contact-zona__nota">{zonaDeservita.nota}</p>
            </div>

            <div className="contact-oficial">
              <span>{etichete.registru}</span>
              <div>
                <strong>{etichete.cui}:</strong> {contact.cui} &nbsp;•&nbsp; {etichete.inregistrata}{' '}
                {t.contact.inregistrata}
              </div>
              <div>{t.contact.caen}</div>
            </div>
          </Reveal>

          <Reveal variant="right" delay={100}>
            <form className="contact-form" ref={formular} onSubmit={trimite} noValidate>
              <p className="contact-form__nota">
                <IconWhatsApp style={{ width: 18, height: 18, color: 'var(--verde-wa)', flexShrink: 0 }} />
                {form.nota}
              </p>

              <div className={`camp ${erori.nume ? 'camp--eroare' : ''}`}>
                <label htmlFor="nume">{form.nume} *</label>
                <input
                  id="nume"
                  name="nume"
                  type="text"
                  autoComplete="name"
                  required
                  value={date.nume}
                  onChange={actualizeaza}
                  aria-invalid={erori.nume ? 'true' : undefined}
                  aria-describedby={erori.nume ? 'eroare-nume' : undefined}
                  placeholder={form.numeExemplu}
                />
                {erori.nume && (
                  <div className="camp__eroare" id="eroare-nume" role="alert">
                    {erori.nume}
                  </div>
                )}
              </div>

              <div className={`camp ${erori.email ? 'camp--eroare' : ''}`}>
                <label htmlFor="email">{form.email} <span className="camp__opt">{form.optional}</span></label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={date.email}
                  onChange={actualizeaza}
                  aria-invalid={erori.email ? 'true' : undefined}
                  aria-describedby={erori.email ? 'eroare-email' : undefined}
                  placeholder={form.emailExemplu}
                />
                {erori.email && (
                  <div className="camp__eroare" id="eroare-email" role="alert">
                    {erori.email}
                  </div>
                )}
              </div>

              <div className={`camp ${erori.mesaj ? 'camp--eroare' : ''}`}>
                <label htmlFor="mesaj">{form.mesaj} *</label>
                <textarea
                  id="mesaj"
                  name="mesaj"
                  required
                  value={date.mesaj}
                  onChange={actualizeaza}
                  aria-invalid={erori.mesaj ? 'true' : undefined}
                  aria-describedby={erori.mesaj ? 'eroare-mesaj' : undefined}
                  placeholder={form.mesajExemplu}
                />
                {erori.mesaj && (
                  <div className="camp__eroare" id="eroare-mesaj" role="alert">
                    {erori.mesaj}
                  </div>
                )}
              </div>

              <button type="submit" className="btn btn--wa">
                <IconWhatsApp style={{ width: 20, height: 20 }} />
                {form.trimite}
              </button>
              <button type="submit" value="email" className="btn btn--email">
                <IconMail width="18" height="18" aria-hidden="true" />
                {form.trimiteEmail}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
