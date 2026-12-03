import { projects, archive } from '../data/profile'
import { useMode } from '../context/mode'
import { Row, Section } from './Notebook'
import Sketch from './Sketch'

export const FILTERS = ['Todos', 'React', 'Node.js', 'Python', 'MongoDB', 'Java', 'C++']

const matches = (tags, filter) => filter === 'Todos' || tags.includes(filter)

function RepoLink({ repo, demo }) {
  if (!repo.public) return <span className="repo is-private">Repositorio privado, demo a pedido</span>
  return (
    <span className="repo-links">
      {demo && (
        <a className="repo" href={demo} target="_blank" rel="noreferrer">
          Probar la demo
        </a>
      )}
      <a className="repo" href={repo.url} target="_blank" rel="noreferrer">
        Ver el código
      </a>
    </span>
  )
}

function Project({ p, detail }) {
  const meta = [p.kind, p.context, p.year].filter(Boolean).join(', ')
  return (
    <Row className="proj" id={`p-${p.id}`} note={p.ai}>
      <article aria-labelledby={`p-${p.id}-t`}>
        <div className="proj-top">
          <div>
            <h3 id={`p-${p.id}-t`}>{p.name}</h3>
            <p className="proj-meta">{meta}</p>
          </div>
          <div className="sketch">
            <Sketch kind={p.sketch} />
          </div>
        </div>
        <p className="proj-problem">{p.problem}</p>
        <p className="learned">
          <mark>
            <strong>Lo que aprendí:</strong> {p.learned}
          </mark>
        </p>
        {detail && (
          <ul className="how" aria-label="Cómo está hecho">
            {p.how.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        <div className="proj-foot">
          <ul className="tags" aria-label="Tecnologías">
            {p.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <RepoLink repo={p.repo} demo={p.demo} />
        </div>
      </article>
    </Row>
  )
}

export default function Projects({ filter, onFilter }) {
  const { detail } = useMode()
  const shown = projects.filter((p) => matches(p.tags, filter))
  const shownArchive = archive.filter((a) => matches(a.tags, filter))

  return (
    <Section
      id="proyectos"
      title="Proyectos"
      intro={
        detail
          ? 'Cada proyecto con su problema, cómo está hecho y lo que me dejó. Las notas del margen cuentan dónde entró la IA.'
          : 'Cada proyecto con su problema y lo que me dejó. Pasá a lectura técnica para ver cómo está hecho.'
      }
      headerExtra={
        <div className="filters" role="group" aria-label="Filtrar por tecnología">
          {FILTERS.map((f) => (
            <button key={f} type="button" className="chip" aria-pressed={filter === f} onClick={() => onFilter(f)}>
              {f}
            </button>
          ))}
        </div>
      }
    >
      {shown.map((p) => (
        <Project key={p.id} p={p} detail={detail} />
      ))}

      {shown.length === 0 && (
        <Row>
          <p className="empty">
            Ningún proyecto destacado usa {filter}.{' '}
            {shownArchive.length > 0 ? 'Está en el archivo, acá abajo.' : ''}{' '}
            <button type="button" className="linklike" onClick={() => onFilter('Todos')}>
              Ver todos
            </button>
          </p>
        </Row>
      )}

      {shownArchive.length > 0 && (
        <Row className="archive" id="archivo">
          <h3>Archivo</h3>
          <dl>
            {shownArchive.map((a) => (
              <div key={a.id} className="archive-item">
                <dt>
                  {a.name} <span className="archive-tags">{a.tags.join(', ')}</span>
                </dt>
                <dd>
                  {a.detail}{' '}
                  {a.repo && (
                    <a href={a.repo} target="_blank" rel="noreferrer">
                      Ver el código
                    </a>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Row>
      )}
    </Section>
  )
}
