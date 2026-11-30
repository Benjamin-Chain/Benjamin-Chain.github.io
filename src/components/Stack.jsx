import { stack, learningNow } from '../data/profile'
import { Row, Section } from './Notebook'

export default function Stack() {
  return (
    <Section
      id="stack"
      title="Stack, con evidencia"
      intro="Cada tecnología con el lugar donde la usé. Si no hay evidencia, no está en la lista."
      note="Un stack sin contexto es una lista de palabras. Con dónde y para qué, se vuelve verificable."
    >
      <Row>
        <table className="stack-table stack">
          <thead>
            <tr>
              <th scope="col">Tecnología</th>
              <th scope="col">Dónde la usé</th>
            </tr>
          </thead>
          <tbody>
            {stack.map((s) => (
              <tr key={s.tech}>
                <th scope="row">{s.tech}</th>
                <td>{s.where}</td>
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
