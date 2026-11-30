// Piezas base del "cuaderno": cada fila tiene un margen (anotaciones)
// y un cuerpo (lo que escribe Benja). La IA siempre anota en el margen.

export function AiNote({ children }) {
  return (
    <p className="ai-note">
      <span className="ai-tag">
        <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M6 0.5 L7.3 4.7 L11.5 6 L7.3 7.3 L6 11.5 L4.7 7.3 L0.5 6 L4.7 4.7 Z" fill="currentColor" />
        </svg>
        <span>IA</span>
      </span>
      {children}
    </p>
  )
}

export function Row({ margin, note, className = '', children, ...rest }) {
  return (
    <div className={`row ${className}`} {...rest}>
      <div className="margin">
        {margin}
        {note && <AiNote>{note}</AiNote>}
      </div>
      <div className="body">{children}</div>
    </div>
  )
}

export function Section({ id, title, intro, note, children, headerExtra }) {
  return (
    <section id={id} className="sec" aria-labelledby={`${id}-titulo`}>
      <Row note={note} className="sec-head">
        <h2 id={`${id}-titulo`}>{title}</h2>
        {intro && <p className="sec-intro">{intro}</p>}
        {headerExtra}
      </Row>
      {children}
    </section>
  )
}
