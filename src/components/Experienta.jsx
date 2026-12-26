import { useTexte } from '../limba.jsx'
import { useReveal } from '../hooks/animatii.js'
import AntetSectiune from './AntetSectiune.jsx'
import Reveal from './Reveal.jsx'

export default function Experienta() {
  const { experienta, experientaSubtitlu, ui } = useTexte()
  const [refTimeline, vizibil] = useReveal({ threshold: 0.2 })

  return (
    <section className="sectiune sectiune--alb" id="experienta">
      <div className="container">
        <AntetSectiune numar="03" titlu={ui.titluri.experienta} subtitlu={experientaSubtitlu} />

        <div className={`timeline ${vizibil ? 'is-vizibil' : ''}`} ref={refTimeline}>
          {experienta.map((e, i) => (
            <Reveal key={i} variant="left" delay={i * 120} className="timeline-item">
              <span className="timeline-item__perioada">{e.perioada}</span>
              <h3 className="timeline-item__rol">{e.rol}</h3>
              <p className="timeline-item__firma">{e.firma}</p>
              <p className="timeline-item__desc">{e.descriere}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
