import { useTexte } from '../limba.jsx'
import AntetSectiune from './AntetSectiune.jsx'
import Reveal from './Reveal.jsx'

// Intrebari frecvente. Doar prima e deschisa, ca pagina sa ramana scurta pe
// telefon. Raspunsurile sunt oricum in HTML, deci datele structurate FAQPage
// raman valide, iar <details> functioneaza si fara JS.
export default function Intrebari() {
  const { intrebari, intrebariSubtitlu, ui } = useTexte()

  return (
    <section className="sectiune sectiune--alb" id="intrebari">
      <div className="container faq__grid">
        <div>
          <AntetSectiune
            numar="05"
            titlu={ui.titluri.intrebari}
            subtitlu={intrebariSubtitlu}
          />
        </div>

        <div className="faq">
          {intrebari.map((item, i) => (
            <Reveal key={item.intrebare} variant="up" delay={i * 50}>
              <details className="faq__item" open={i === 0}>
                <summary className="faq__intrebare">
                  <h3>{item.intrebare}</h3>
                  <span className="faq__semn" aria-hidden="true"></span>
                </summary>
                <p className="faq__raspuns">{item.raspuns}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
