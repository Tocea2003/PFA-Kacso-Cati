import { aspectServicii, dimensiuniPoze, construiesteLinkWhatsApp } from '../data/content.js'
import { useTexte } from '../limba.jsx'
import ImagineCuFallback from './ImagineCuFallback.jsx'
import { IconServiciu } from './Icons.jsx'
import AntetSectiune from './AntetSectiune.jsx'
import Reveal from './Reveal.jsx'

export default function Servicii() {
  const t = useTexte()
  const { servicii, serviciiSubtitlu, ui } = t

  return (
    <section className="sectiune" id="servicii">
      <div className="container">
        <AntetSectiune titlu={ui.titluri.servicii} subtitlu={serviciiSubtitlu} />

        <div className="servicii__grid">
          {aspectServicii.map(({ id, icon, imagine, lat, principal }) => {
            const s = servicii.find((x) => x.id === id)
            const clase = [
              'serviciu',
              lat && 'serviciu--lat',
              imagine && 'serviciu--poza',
              principal && 'serviciu--principal',
            ]
            return (
              <Reveal as="article" key={id} className={clase.filter(Boolean).join(' ')}>
                {imagine && (
                  <div className="serviciu__poza">
                    <ImagineCuFallback
                      src={imagine}
                      alt=""
                      eticheta={ui.pozaLipsa}
                      latime={dimensiuniPoze.serviciu.latime}
                      inaltime={dimensiuniPoze.serviciu.inaltime}
                    />
                  </div>
                )}
                <div className="serviciu__corp">
                  <span className="serviciu__icon" aria-hidden="true">
                    <IconServiciu tip={icon} />
                  </span>
                  <h3 className="serviciu__titlu">{s.titlu}</h3>
                  <p className="serviciu__desc">{s.descriere}</p>
                  <a
                    className="serviciu__link"
                    href={construiesteLinkWhatsApp(t, { mesaj: s.titlu })}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${ui.cereOferta}: ${s.titlu}`}
                  >
                    {ui.cereOferta} <span aria-hidden="true">→</span>
                  </a>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
