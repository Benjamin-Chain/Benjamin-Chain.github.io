// Se usa solo al compilar: genera el HTML de la página para que buscadores y vistas previas
// (LinkedIn, WhatsApp) vean el contenido sin ejecutar JavaScript.
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { profile, stackGroups } from './data/profile'

export const SITE_URL = 'https://benjamin-chain.github.io/'

export function render() {
  return renderToString(<App />)
}

const tools = () => stackGroups.flatMap((group) => group.items)

// Datos estructurados (schema.org): quién es, dónde está y qué herramientas conoce,
// con los otros nombres con los que se las busca (NodeJS, ReactJS, GCP...).
export function structuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    alternateName: ['Benja', 'Benjamin Chain'],
    jobTitle: profile.role,
    description: profile.intro,
    url: SITE_URL,
    email: `mailto:${profile.links.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Montevideo', addressCountry: 'UY' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad de la Empresa (UDE)' },
    sameAs: [profile.links.github, profile.links.linkedin].filter(Boolean),
    knowsAbout: tools().map((tool) => ({
      '@type': 'Thing',
      name: tool.name,
      ...(tool.aliases.length ? { alternateName: tool.aliases } : {}),
    })),
  }
}

export function keywords() {
  const words = tools().flatMap((tool) => [tool.name, ...tool.aliases])
  return [...new Set(['desarrollador de software', 'Montevideo', 'Uruguay', 'portfolio', ...words])].join(', ')
}
