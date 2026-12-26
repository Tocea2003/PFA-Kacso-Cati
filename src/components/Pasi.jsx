import { useTexte } from '../limba.jsx'
import AntetSectiune from './AntetSectiune.jsx'
import Reveal from './Reveal.jsx'

// Cum decurge colaborarea. Lista ordonata: ordinea pasilor conteaza.
export default function Pasi() {
  const { pasi, pasiSubtitlu, ui } = useTexte()

  return (
    <section className="sectiune sectiune--gri" id="pasi">
      <div className="container">
        <AntetSectiune numar="02" titlu={ui.titluri.pasi} subtitlu={pasiSubtitlu} />

        <ol className="pasi">
          {pasi.map((p, i) => (
            <Reveal as="li" className="pas" key={p.titlu} delay={i * 90}>
              <span className="pas__numar" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="pas__titlu">{p.titlu}</h3>
              <p className="pas__desc">{p.descriere}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
