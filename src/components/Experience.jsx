import { experience } from '../data/profile'
import { Row, Section } from './Notebook'

export default function Experience() {
  return (
    <Section
      id="experiencia"
      title="Experiencia y formación"
      intro="Trabajo y estudio en paralelo. Lo que aprendo en un lado lo pruebo en el otro."
    >
      {experience.map((item) => (
        <Row
          key={item.id}
          className="xp"
          margin={
            <p className="margin-meta">
              <strong>{item.period}</strong>
              {item.duration && (
                <>
                  <br />
                  {item.duration}
                </>
              )}
            </p>
          }
          note={item.note}
        >
          <h3>{item.title}</h3>
          <p className="xp-role">{item.subtitle}</p>
          {item.area && <p className="xp-area">{item.area}</p>}
          {item.groups ? (
            item.groups.map((g) => (
              <div className="xp-group" key={g.title}>
                <h4>{g.title}</h4>
                <ul className="xp-points">
                  {g.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ))
          ) : (
            <ul className="xp-points">
              {item.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          )}
          {item.tags && (
            <ul className="tags xp-tags" aria-label="Tecnologías">
              {item.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
        </Row>
      ))}
    </Section>
  )
}
