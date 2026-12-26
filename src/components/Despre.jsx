import { contact, poze, dimensiuniPoze } from '../data/content.js'
import { useTexte } from '../limba.jsx'
import { IconAward, IconTools } from './Icons.jsx'
import ImagineCuFallback from './ImagineCuFallback.jsx'
import AntetSectiune from './AntetSectiune.jsx'
import Reveal from './Reveal.jsx'

export default function Despre() {
  const { despre, inchidere, calificari, competente, ui } = useTexte()

  return (
    <section className="sectiune sectiune--alb" id="despre">
      <div className="container">
        <AntetSectiune numar="03" titlu={ui.titluri.despre} />

        <div className="despre__grid">
          <Reveal className="despre__text" variant="left">
            <figure className="despre__profil">
              <ImagineCuFallback
                src={poze.profil}
                alt={ui.despre.altPoza}
                eticheta={ui.despre.pozaProfil}
                latime={dimensiuniPoze.profil.latime}
                inaltime={dimensiuniPoze.profil.inaltime}
              />
              <figcaption>{contact.nume}</figcaption>
            </figure>
            {despre.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <p className="despre__inchidere">{inchidere}</p>
          </Reveal>

          <Reveal variant="right" delay={100}>
            <div className="despre__box">
              <h3>
                <IconAward style={{ width: 20, height: 20, color: 'var(--albastru-mediu)' }} />
                {ui.despre.calificari}
              </h3>
              <div className="tag-lista">
                {calificari.map((c) => (
                  <span className="tag tag--accent" key={c}>
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="despre__box">
              <h3>
                <IconTools style={{ width: 20, height: 20, color: 'var(--albastru-mediu)' }} />
                {ui.despre.competente}
              </h3>
              <div className="tag-lista">
                {competente.map((c) => (
                  <span className="tag" key={c}>
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
