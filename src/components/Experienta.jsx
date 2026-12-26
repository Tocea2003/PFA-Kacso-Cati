import { useTexte } from '../limba.jsx'
import AntetSectiune from './AntetSectiune.jsx'
import Reveal from './Reveal.jsx'

export default function Experienta() {
  const { experienta, experientaSubtitlu, ui } = useTexte()

  return (
    <section className="sectiune sectiune--fara-sus" id="experienta">
      <div className="container">
        <AntetSectiune titlu={ui.titluri.experienta} subtitlu={experientaSubtitlu} />

        <ol className="parcurs">
          {experienta.map((e) => (
            <Reveal as="li" className="parcurs__rand" key={e.firma}>
              <span className="parcurs__perioada">{e.perioada}</span>
              <div>
                <h3 className="parcurs__rol">{e.rol}</h3>
                <p className="parcurs__firma">{e.firma}</p>
              </div>
              <p className="parcurs__desc">{e.descriere}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
