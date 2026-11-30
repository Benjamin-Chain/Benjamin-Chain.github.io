# Portfolio de Benjamín Chaín

Portfolio personal hecho con React y Vite. La idea: un cuaderno cuadriculado donde yo escribo en la columna principal y la IA anota en el margen. Se puede "consultar" desde la consola del inicio.

## Correrlo en local

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera dist/
npm run preview  # sirve dist/ para probar el build
```

## Editar el contenido

Todo el texto vive en `src/data/profile.js`: perfil, ciclo de aprendizaje, experiencia, proyectos, archivo y stack. Los componentes solo lo muestran.

Los textos marcados con `BORRADOR` son propuestas armadas a partir del stack y los repos; conviene ajustarlos a lo que pasó de verdad (sobre todo la experiencia laboral y las notas de IA de cada proyecto).

Para mostrar LinkedIn o correo en Contacto, completá `profile.links.linkedin` y `profile.links.email`. Si quedan vacíos, no aparecen.

## La consola "Preguntale a este portfolio"

Está en `src/lib/ask.js`. No llama a ningún modelo: normaliza la pregunta, busca palabras clave por intención y arma la respuesta con los datos de `profile.js`. Para sumar un tema nuevo, agregá un objeto a `intents` con sus `keys`, su `answer` y, si querés, `actions` (links a secciones o filtros de proyectos).

## Estructura

```
src/
├── App.jsx                 # arma la página
├── styles.css              # tokens de color y tipografía, layout del cuaderno
├── context/mode.jsx        # lectura rápida / técnica (se recuerda en localStorage)
├── data/profile.js         # TODO el contenido
├── lib/ask.js              # asistente local de la consola
├── lib/usePrefersReducedMotion.js
└── components/
    ├── Notebook.jsx        # Row, Section y AiNote: margen + cuerpo
    ├── Header.jsx
    ├── Hero.jsx
    ├── AskConsole.jsx
    ├── Method.jsx          # ciclo de aprendizaje con el anillo en SVG
    ├── Experience.jsx
    ├── Projects.jsx        # filtros por tecnología + archivo
    ├── Sketch.jsx          # dibujos de línea de cada proyecto
    ├── Stack.jsx
    └── Contact.jsx
```

## Publicarlo en GitHub Pages

1. Creá un repo (por ejemplo `Benjamin-Chain.github.io` para que quede en la raíz, o cualquier otro nombre).
2. Subí este proyecto a la rama `main`.
3. En el repo: Settings → Pages → Source: **GitHub Actions**.
4. El workflow `.github/workflows/deploy.yml` compila y publica en cada push a `main`.

`vite.config.js` usa `base: './'`, así que funciona tanto en la raíz como en una subruta.

## Accesibilidad

- Navegable con teclado y foco visible.
- Respeta `prefers-reduced-motion` (la respuesta aparece entera, sin efecto de tipeo).
- Tema claro y oscuro según la preferencia del sistema.
