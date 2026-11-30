import { useState } from 'react'
import { method } from '../data/profile'
import { Row, Section } from './Notebook'

// Anillo del ciclo: cuatro arcos en sentido horario, uno por etapa.
const W = 300
const H = 260
const CX = W / 2
const CY = H / 2
const R = 84
// Etapas ubicadas en las diagonales: arriba-izquierda, arriba-derecha, abajo-derecha, abajo-izquierda.
const CENTERS = [-45, 45, 135, 225]
const SPAN = 36 // grados a cada lado del centro de cada arco

const polar = (deg, r = R) => {
  const rad = ((deg - 90) * Math.PI) / 180
  return [CX + r * Math.cos(rad), CY + r * Math.sin(rad)]
}

const arc = (center) => {
  const [x1, y1] = polar(center - SPAN)
  const [x2, y2] = polar(center + SPAN)
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${R} ${R} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`
}

const LABELS = [
  { x: 10, y: 26, anchor: 'start' },
  { x: W - 10, y: 26, anchor: 'end' },
  { x: W - 10, y: H - 14, anchor: 'end' },
  { x: 10, y: H - 14, anchor: 'start' },
]

function LoopRing({ active }) {
  return (
    <svg className="ring" width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Ciclo de aprendizaje: preguntar, prototipar, verificar y documentar, y vuelta a empezar">
      <defs>
        <marker id="flecha" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
        </marker>
      </defs>
      <circle cx={CX} cy={CY} r={R} className="ring-track" />
      {method.map((step, i) => (
        <path key={step.id} d={arc(CENTERS[i])} className={`ring-arc${active === i ? ' is-on' : ''}`} markerEnd="url(#flecha)" />
      ))}
      {method.map((step, i) => (
        <text key={step.id} x={LABELS[i].x} y={LABELS[i].y} textAnchor={LABELS[i].anchor} className={`ring-label${active === i ? ' is-on' : ''}`}>
          {step.title}
        </text>
      ))}
      <text x={CX} y={CY - 6} textAnchor="middle" className="ring-center">
        la IA acelera
      </text>
      <text x={CX} y={CY + 16} textAnchor="middle" className="ring-center ring-center-me">
        yo decido
      </text>
    </svg>
  )
}

export default function Method() {
  const [active, setActive] = useState(null)
  return (
    <Section
      id="metodo"
      title="Cómo aprendo"
      intro="Trabajo en un ciclo corto. La IA acelera cada vuelta; lo que no delego es entender el problema, elegir la solución y comprobar que funciona."
      note="El ciclo se repite en cada proyecto. Cada vuelta deja algo escrito, y eso es lo que hace que lo aprendido se quede."
    >
      <Row>
        <div className="loop" onMouseLeave={() => setActive(null)}>
          <div className="loop-figure">
            <LoopRing active={active} />
          </div>
          <ol className="loop-steps">
            {method.map((step, i) => (
              <li
                key={step.id}
                tabIndex={0}
                className={active === i ? 'is-on' : ''}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
              >
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                <p className="evidence">
                  <span>En mis proyectos: </span>
                  {step.evidence}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Row>
    </Section>
  )
}
