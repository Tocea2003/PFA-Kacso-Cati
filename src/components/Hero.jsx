import { poze, dimensiuniPoze, construiesteLinkWhatsApp } from '../data/content.js'
import { useTexte } from '../limba.jsx'
import ImagineCuFallback from './ImagineCuFallback.jsx'
import { IconCheck, IconWhatsApp } from './Icons.jsx'

export default function Hero() {
  const t = useTexte()
  const { hero, ui } = t

  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__text">
          <h1 className="hero__titlu">{hero.titlu}</h1>
          <p className="hero__subtitlu">{hero.subtitlu}</p>
          <div className="hero__actiuni">
            <a
              className="btn btn--wa"
              href={construiesteLinkWhatsApp(t)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconWhatsApp width="20" height="20" aria-hidden="true" />
              {ui.hero.butonWhatsApp}
            </a>
            <a className="btn btn--contur" href="#servicii">
              {ui.hero.butonServicii}
            </a>
          </div>
          <p className="hero__semnatura">{hero.eyebrow}</p>
        </div>

        {/* Piesa tratata ca un desen de inspectie: cota, punct de control vizual
            si marcajul „conform”. Pozitiile sunt procente din poza (vezi CSS). */}
        <figure className="inspectie">
          <ImagineCuFallback
            src={poze.piesa}
            srcMobil={poze.piesaMobil}
            alt={ui.hero.altPoza}
            eticheta={ui.pozaLipsa}
            latime={dimensiuniPoze.piesa.latime}
            inaltime={dimensiuniPoze.piesa.inaltime}
            prioritate
          />
          <span className="inspectie__cota">
            <span>{ui.hero.dimensional}</span>
          </span>
          <span className="inspectie__punct">
            <span>{ui.hero.vizual}</span>
          </span>
          <span className="inspectie__conform">
            <IconCheck width="18" height="18" aria-hidden="true" />
            {ui.hero.conform}
          </span>
        </figure>
      </div>
    </section>
  )
}
