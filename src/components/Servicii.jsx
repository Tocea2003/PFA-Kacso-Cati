import { imaginiServicii, dimensiuniPoze, construiesteLinkWhatsApp } from '../data/content.js'
import { useTexte } from '../limba.jsx'
import ImagineCuFallback from './ImagineCuFallback.jsx'
import { IconServiciu } from './Icons.jsx'
import AntetSectiune from './AntetSectiune.jsx'
import Reveal from './Reveal.jsx'

export default function Servicii() {
  const t = useTexte()
  const { servicii, serviciiSubtitlu, ui } = t

  return (
    <section className="sectiune sectiune--alb" id="servicii">
      <div className="container">
        <AntetSectiune numar="01" titlu={ui.titluri.servicii} subtitlu={serviciiSubtitlu} />

        <div className="servicii__grid">
          {servicii.map((s, i) => (
            <Reveal key={s.id} variant="up" delay={(i % 4) * 70} className="servicii__celula">
              <article className="serviciu-card">
                <div className="serviciu-card__media">
                  <div className="serviciu-card__poza">
                    <ImagineCuFallback
                      src={imaginiServicii[s.id].imagine}
                      alt={s.titlu}
                      eticheta={ui.pozaLipsa}
                      latime={dimensiuniPoze.serviciu.latime}
                      inaltime={dimensiuniPoze.serviciu.inaltime}
                    />
                  </div>
                  <span className="serviciu-card__icon">
                    <IconServiciu tip={imaginiServicii[s.id].icon} />
                  </span>
                </div>
                <div className="serviciu-card__body">
                  <h3 className="serviciu-card__titlu">{s.titlu}</h3>
                  <p className="serviciu-card__desc">{s.descriere}</p>
                  <a
                    className="serviciu-card__link"
                    href={construiesteLinkWhatsApp(t, { mesaj: s.titlu })}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${ui.cereOferta}: ${s.titlu}`}
                  >
                    {ui.cereOferta} <span aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
