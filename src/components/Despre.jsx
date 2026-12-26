import { contact, poze, dimensiuniPoze } from '../data/content.js'
import { useTexte } from '../limba.jsx'
import ImagineCuFallback from './ImagineCuFallback.jsx'
import Reveal from './Reveal.jsx'

function Lista({ titlu, elemente }) {
  return (
    <div>
      <h3 className="despre__lista-titlu">{titlu}</h3>
      <ul className="despre__lista">
        {elemente.map((e) => (
          <li key={e}>{e}</li>
        ))}
      </ul>
    </div>
  )
}

export default function Despre() {
  const t = useTexte()
  const { despre, inchidere, calificari, competente, ui } = t

  return (
    <section className="sectiune" id="despre">
      <div className="container despre__grid">
        <Reveal as="figure" className="despre__profil">
          <ImagineCuFallback
            src={poze.profil}
            alt={ui.despre.altPoza}
            eticheta={ui.despre.pozaProfil}
            latime={dimensiuniPoze.profil.latime}
            inaltime={dimensiuniPoze.profil.inaltime}
          />
          <figcaption>
            <strong>{contact.nume}</strong>
            {t.contact.descriereScurta}
          </figcaption>
        </Reveal>

        <Reveal className="despre__text">
          <h2 className="sectiune-titlu">{ui.titluri.despre}</h2>
          {despre.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <p className="despre__inchidere">{inchidere}</p>
          <div className="despre__liste">
            <Lista titlu={ui.despre.calificari} elemente={calificari} />
            <Lista titlu={ui.despre.competente} elemente={competente} />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
