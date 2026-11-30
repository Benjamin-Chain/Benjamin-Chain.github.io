import { useCallback, useEffect, useRef, useState } from 'react'
import { answer, suggestions } from '../lib/ask'
import { usePrefersReducedMotion } from '../lib/usePrefersReducedMotion'

// Escribe la respuesta de a poco, como si la IA la estuviera redactando.
function Typed({ text, animate, onTick, onDone }) {
  const [shown, setShown] = useState(animate ? 0 : text.length)

  useEffect(() => {
    if (!animate) {
      setShown(text.length)
      onDone?.()
      return
    }
    let i = 0
    const step = Math.max(1, Math.round(text.length / 80))
    const id = setInterval(() => {
      i = Math.min(text.length, i + step)
      setShown(i)
      onTick?.()
      if (i >= text.length) {
        clearInterval(id)
        onDone?.()
      }
    }, 18)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, animate])

  return (
    <>
      {text.slice(0, shown)}
      {shown < text.length && <span className="caret" aria-hidden="true" />}
    </>
  )
}

export default function AskConsole({ onFilter }) {
  const reduced = usePrefersReducedMotion()
  const [log, setLog] = useState([])
  const [typingId, setTypingId] = useState(null)
  const [input, setInput] = useState('')
  const [announce, setAnnounce] = useState('')
  const logRef = useRef(null)
  const started = useRef(false)
  const nextId = useRef(1)

  const scrollLog = useCallback(() => {
    const el = logRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [])

  const ask = useCallback(
    (question) => {
      const q = question.trim()
      if (!q) return
      const res = answer(q)
      const id = nextId.current++
      setLog((prev) => [...prev.slice(-5), { ...res, topic: res.id, id, q }])
      setTypingId(id)
      setInput('')
    },
    [],
  )

  // Un único momento animado: al cargar, el portfolio se presenta solo.
  useEffect(() => {
    if (started.current) return
    started.current = true
    ask(suggestions[0])
  }, [ask])

  useEffect(scrollLog, [log, scrollLog])

  const finish = useCallback((entry) => {
    setTypingId((current) => (current === entry.id ? null : current))
    setAnnounce(entry.text)
  }, [])

  const busy = typingId !== null

  return (
    <div className="console">
      <div className="console-head">
        <h2 className="console-title">Preguntale a este portfolio</h2>
        <p className="console-sub">Respuestas armadas con lo que está escrito en este sitio.</p>
      </div>

      <div className="console-log" ref={logRef}>
        {log.map((entry) => {
          const animating = entry.id === typingId
          return (
            <div className="exchange" key={entry.id}>
              <p className="q">{entry.q}</p>
              <p className="a">
                <span className="ai-tag" aria-hidden="true">
                  <svg width="11" height="11" viewBox="0 0 12 12">
                    <path d="M6 0.5 L7.3 4.7 L11.5 6 L7.3 7.3 L6 11.5 L4.7 7.3 L0.5 6 L4.7 4.7 Z" fill="currentColor" />
                  </svg>
                  <span>IA</span>
                </span>
                <Typed
                  text={entry.text}
                  animate={animating && !reduced}
                  onTick={scrollLog}
                  onDone={() => finish(entry)}
                />
              </p>
              {!animating && entry.actions.length > 0 && (
                <p className="a-actions">
                  {entry.actions.map((act) => (
                    <a key={act.label} href={act.href} onClick={() => act.filter && onFilter?.(act.filter)}>
                      {act.label}
                    </a>
                  ))}
                </p>
              )}
            </div>
          )
        })}
      </div>

      <div className="sr-only" aria-live="polite">
        {announce}
      </div>

      <form
        className="console-form"
        onSubmit={(e) => {
          e.preventDefault()
          if (!busy) ask(input)
        }}
      >
        <label htmlFor="pregunta" className="sr-only">
          Tu pregunta
        </label>
        <input
          id="pregunta"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribí tu pregunta"
          autoComplete="off"
          maxLength={160}
        />
        <button type="submit" disabled={busy || !input.trim()}>
          Preguntar
        </button>
      </form>

      <div className="chips" aria-label="Preguntas sugeridas">
        {suggestions.slice(1).map((s) => (
          <button key={s} type="button" className="chip" disabled={busy} onClick={() => ask(s)}>
            {s}
          </button>
        ))}
      </div>

      <p className="console-foot">
        Funciona sin conexión a ningún modelo: busca tu pregunta entre los temas de este portfolio. No guarda lo que escribís.
      </p>
    </div>
  )
}
