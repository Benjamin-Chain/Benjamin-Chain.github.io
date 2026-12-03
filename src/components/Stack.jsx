import { stackGroups, practices, learningNow } from '../data/profile'
import { Row, Section } from './Notebook'

function Tile({ item }) {
  return (
    <li className="tile">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d={item.icon.path} />
      </svg>
      <span>{item.name}</span>
    </li>
  )
}

export default function Stack() {
  return (
    <Section
      id="stack"
      title="Stack, con evidencia"
      intro="Las herramientas con las que trabajo y dónde las usé. Si no hay evidencia, no está en la lista."
      note="Un stack sin contexto es una lista de logos. Con dónde y para qué, se vuelve verificable."
    >
      {stackGroups.map((group) => (
        <Row
          key={group.id}
          className="stack-group"
          margin={<h3 className="stack-group-title">{group.title}</h3>}
        >
          <ul className="tiles" aria-label={group.title}>
            {group.items.map((item) => (
              <Tile key={item.name} item={item} />
            ))}
          </ul>
          <p className="stack-evidence">{group.evidence}</p>
        </Row>
      ))}
      <Row className="stack-group" margin={<h3 className="stack-group-title">Prácticas</h3>}>
        <table className="stack-table">
          <thead>
            <tr>
              <th scope="col">Práctica</th>
              <th scope="col">Dónde la apliqué</th>
            </tr>
          </thead>
          <tbody>
            {practices.map((p) => (
              <tr key={p.name}>
                <th scope="row">{p.name}</th>
                <td>{p.where}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="learning-now">
          <mark>
            <strong>Aprendiendo ahora:</strong> {learningNow}
          </mark>
        </p>
      </Row>
    </Section>
  )
}
