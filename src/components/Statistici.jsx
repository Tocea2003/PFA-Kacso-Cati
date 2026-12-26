import { useTexte } from '../limba.jsx'

// Experienta pe scurt, imediat sub hero.
export default function Statistici() {
  const { statistici, ui } = useTexte()

  return (
    <section className="repere" aria-label={ui.cifreCheie}>
      <dl className="container repere__grid">
        {statistici.map((s) => (
          <div className="reper" key={s.valoare}>
            <dt>{s.valoare}</dt>
            <dd>{s.eticheta}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
