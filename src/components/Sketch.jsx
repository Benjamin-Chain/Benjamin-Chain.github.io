// Dibujos de línea para cada proyecto, como bocetos en el cuaderno.
const common = {
  viewBox: '0 0 64 64',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export default function Sketch({ kind }) {
  switch (kind) {
    case 'form':
      return (
        <svg {...common}>
          <rect x="14" y="10" width="36" height="46" rx="3" />
          <path d="M25 10V6h14v4" />
          <rect x="20" y="19" width="7" height="7" rx="1.5" />
          <path d="M21.8 22.6l1.7 1.7 3.2-3.4" className="sk-accent" />
          <path d="M31 22.5h13" />
          <rect x="20" y="31" width="7" height="7" rx="1.5" />
          <path d="M21.8 34.6l1.7 1.7 3.2-3.4" className="sk-accent" />
          <path d="M31 34.5h13" />
          <rect x="20" y="43" width="7" height="7" rx="1.5" />
          <path d="M31 46.5h8" />
        </svg>
      )
    case 'wave':
      return (
        <svg {...common}>
          <path d="M6 32h4M14 27v10M20 20v24M26 25v14M32 12v40M38 22v20M44 27v10M50 30v4M54 32h4" />
          <path d="M32 12v40" className="sk-accent" />
        </svg>
      )
    case 'calendar':
      return (
        <svg {...common}>
          <rect x="8" y="10" width="48" height="44" rx="3" />
          <path d="M8 20h48M20 10v44M32 10v44M44 10v44" />
          <rect x="22" y="24" width="8" height="12" rx="1" />
          <rect x="34" y="30" width="8" height="12" rx="1" />
          <rect x="22" y="33" width="8" height="12" rx="1" className="sk-accent" />
          <path d="M23 38l6 6M29 38l-6 6" className="sk-accent" />
        </svg>
      )
    case 'ticket':
      return (
        <svg {...common}>
          <path d="M8 18h48v9a5 5 0 0 0 0 10v9H8v-9a5 5 0 0 0 0-10z" />
          <path d="M42 18v28" strokeDasharray="2 3" />
          <path d="M15 27h18M15 33h12M15 39h15" />
          <path d="M46 28l4 4-4 4" className="sk-accent" />
        </svg>
      )
    case 'threshold':
      return (
        <svg {...common}>
          <path d="M8 10v44h48" />
          <path d="M12 22h42" strokeDasharray="3 3" />
          <path d="M12 44l7-5 6 3 6-9 5 4 5-19 5 16 6-4" />
          <circle cx="41" cy="18" r="3" className="sk-accent" />
        </svg>
      )
    default:
      return null
  }
}
