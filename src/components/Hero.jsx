import { contact, poze, dimensiuniPoze, construiesteLinkWhatsApp } from '../data/content.js'
import { useTexte } from '../limba.jsx'
import ImagineCuFallback from './ImagineCuFallback.jsx'
import { IconWhatsApp } from './Icons.jsx'

export default function Hero() {
  const t = useTexte()
  const { hero, ui } = t
  const linkWA = construiesteLinkWhatsApp(t)

  return (
    <section className="hero" id="top">
      <div className="hero__bg">
        <ImagineCuFallback
          src={poze.hero}
          srcMobil={poze.heroMobil}
          alt={ui.hero.altPoza}
          eticheta={ui.pozaLipsa}
          latime={dimensiuniPoze.hero.latime}
          inaltime={dimensiuniPoze.hero.inaltime}
          prioritate
        />
      </div>
      <div className="hero__overlay"></div>

      <div className="container">
        <div className="hero__content">
          <span className="hero__eyebrow eticheta-tehnica">{hero.eyebrow}</span>
          <h1 className="hero__titlu">
            {hero.titlu} <br />
            <span className="hero__nume">{contact.nume}</span>
          </h1>
          <p className="hero__subtitlu">{hero.subtitlu}</p>
          <div className="hero__actiuni">
            <a
              className="btn btn--wa"
              href={linkWA}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconWhatsApp style={{ width: 20, height: 20 }} />
              {ui.hero.butonWhatsApp}
            </a>
            <a className="btn btn--contur" href="#servicii">
              {ui.hero.butonServicii}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
