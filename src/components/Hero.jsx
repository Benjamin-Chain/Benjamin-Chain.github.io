import { profile } from '../data/profile'
import { Row } from './Notebook'
import AskConsole from './AskConsole'

export default function Hero({ onFilter }) {
  return (
    <section id="inicio" className="hero" aria-labelledby="titulo">
      <Row
        note="Este portfolio se puede consultar. Escribí abajo lo que preguntarías en una entrevista."
        margin={
          <p className="margin-meta">
            {profile.role}
            <br />
            {profile.location}
            {profile.links.email && (
              <>
                <br />
                <a href={`mailto:${profile.links.email}`}>{profile.links.email}</a>
              </>
            )}
          </p>
        }
      >
        <h1 id="titulo">
          {profile.headline.map((line) => (
            <span key={line} className="h1-line">
              {line}{' '}
            </span>
          ))}
        </h1>
        <p className="lede">{profile.intro}</p>
        <AskConsole onFilter={onFilter} />
      </Row>
    </section>
  )
}
