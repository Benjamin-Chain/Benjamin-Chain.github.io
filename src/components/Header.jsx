import { profile } from '../data/profile'
import { useMode } from '../context/mode'
import ThemeToggle from './ThemeToggle'

const NAV = [
  { href: '#metodo', label: 'Cómo aprendo' },
  { href: '#experiencia', label: 'Experiencia' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#stack', label: 'Stack' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Header() {
  const { detail, setDetail } = useMode()
  return (
    <header className="top">
      <a className="brand" href="#inicio">
        {profile.name}
      </a>
      <nav className="nav scroll" aria-label="Secciones">
        {NAV.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <div className="top-tools">
        <div className="mode" role="group" aria-label="Nivel de detalle">
          <span className="mode-label">Lectura</span>
          <div className="seg">
            <button type="button" aria-pressed={!detail} onClick={() => setDetail(false)}>
              Rápida
            </button>
            <button type="button" aria-pressed={detail} onClick={() => setDetail(true)}>
              Técnica
            </button>
          </div>
        </div>
        <ThemeToggle />
      </div>
    </header>
  )
}
