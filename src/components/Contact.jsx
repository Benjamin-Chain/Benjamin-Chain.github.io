import { useState } from 'react'
import { profile } from '../data/profile'
import { Row, Section } from './Notebook'

function CopyEmail({ email }) {
  const [state, setState] = useState('idle')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setState('ok')
    } catch {
      setState('error')
    }
    setTimeout(() => setState('idle'), 2400)
  }
  return (
    <button type="button" className="chip" onClick={copy}>
      {state === 'ok' ? 'Correo copiado' : state === 'error' ? 'Copialo a mano' : 'Copiar correo'}
    </button>
  )
}

export default function Contact() {
  const { github, linkedin, email } = profile.links
  return (
    <Section id="contacto" title="Contacto">
      <Row note="Si llegaste hasta acá preguntando cosas en la consola de arriba, ya viste cómo trabaja: preguntar primero.">
        <p className="contact-lede">
          Si buscás a alguien que aprenda rápido, verifique lo que hace y lo deje por escrito, escribime.
        </p>
        <ul className="contact-links">
          <li>
            <span className="contact-k">GitHub</span>
            <a href={github} target="_blank" rel="noreferrer">
              {github.replace('https://', '')}
            </a>
          </li>
          {linkedin && (
            <li>
              <span className="contact-k">LinkedIn</span>
              <a href={linkedin} target="_blank" rel="noreferrer">
                {linkedin.replace('https://', '').replace('www.', '')}
              </a>
            </li>
          )}
          {email && (
            <li>
              <span className="contact-k">Correo</span>
              <a href={`mailto:${email}`}>{email}</a>
              <CopyEmail email={email} />
            </li>
          )}
        </ul>
      </Row>
    </Section>
  )
}
