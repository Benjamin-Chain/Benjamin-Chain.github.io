import { createContext, useContext, useEffect, useState } from 'react'

// Modo de lectura: "rapida" (para recruiters) o "tecnica" (para devs).
const ModeContext = createContext({ detail: false, setDetail: () => {} })

const KEY = 'portfolio-modo'

export function ModeProvider({ children }) {
  const [detail, setDetail] = useState(() => {
    try {
      return localStorage.getItem(KEY) === 'tecnica'
    } catch {
      return false
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(KEY, detail ? 'tecnica' : 'rapida')
    } catch {
      /* sin almacenamiento disponible: el modo vive solo en memoria */
    }
  }, [detail])

  return <ModeContext.Provider value={{ detail, setDetail }}>{children}</ModeContext.Provider>
}

export const useMode = () => useContext(ModeContext)
