import { useState } from 'react'
import { ModeProvider } from './context/mode'
import { profile } from './data/profile'
import Header from './components/Header'
import Hero from './components/Hero'
import Method from './components/Method'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Stack from './components/Stack'
import Contact from './components/Contact'
import { Row } from './components/Notebook'

export default function App() {
  const [filter, setFilter] = useState('Todos')

  return (
    <ModeProvider>
      <div className="page">
        <a className="skip" href="#contenido">
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido">
          <Hero onFilter={setFilter} />
          <Method />
          <Experience />
          <Projects filter={filter} onFilter={setFilter} />
          <Stack />
          <Contact />
        </main>
        <footer className="foot">
          <Row>
            <p>
              Hecho con React y Vite, con la IA como pair programmer, igual que todo lo demás. Actualizado en{' '}
              {profile.updated}.
            </p>
          </Row>
        </footer>
      </div>
    </ModeProvider>
  )
}
