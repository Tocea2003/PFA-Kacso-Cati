import Reveal from './Reveal.jsx'

// Antetul standard al unei sectiuni: titlu si, optional, subtitlu.
export default function AntetSectiune({ titlu, subtitlu }) {
  return (
    <Reveal className="sectiune-antet">
      <h2 className="sectiune-titlu">{titlu}</h2>
      {subtitlu && <p className="sectiune-subtitlu">{subtitlu}</p>}
    </Reveal>
  )
}
