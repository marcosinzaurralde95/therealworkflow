# IA Tools 2026 🤖

Guía completa, detallada y exhaustiva de las **91+ mejores herramientas de Inteligencia Artificial para 2026**: comparativas, precios, casos de uso, roadmaps y recursos. Contenido en español.

## Stack

| Tecnología | Uso |
|---|---|
| React 19 + Vite 7 | UI framework + build tool |
| Tailwind CSS 3 | Estilos (dark mode exclusivo) |
| Framer Motion | Animaciones |
| Lucide React | Iconografía |
| react-markdown + remark-gfm | Renderizado de contenido Markdown |

## Estructura

```
src/
├── App.jsx              # Componente raíz: Layout > Hero > ToolGrid > Sections
├── main.jsx / index.css # Entry point + design tokens (dark)
├── components/          # Layout, Hero, ToolCard, ToolGrid, Section, MarkdownRenderer, ...
├── data/
│   ├── raw.md           # Fuente de verdad del contenido (Markdown)
│   └── content.json     # Contenido parseado que consume la app (generado)
├── hooks/               # useContentLoader, useDebounce, useDarkMode
├── utils/               # Helpers + validación de datos
└── test/                # Tests con Vitest
scripts/
└── parse-data.js        # Convierte raw.md -> content.json
```

## Desarrollo

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # build de producción -> dist/
npm run lint     # ESLint
npm test         # Vitest (run único)
npm run parse    # regenerar content.json desde raw.md
```

## Contenido

El contenido vive en `src/data/raw.md`. Para actualizar la guía:

1. Edita `src/data/raw.md` (secciones `##`, herramientas `### **#N: Nombre**` dentro de `TOP 20 HERRAMIENTAS`).
2. Ejecuta `npm run parse` para regenerar `src/data/content.json`.
3. Verifica con `npm run build`.

## Despliegue

Ver [DEPLOY.md](./DEPLOY.md). Sitio estático (`dist/`) listo para Netlify, Vercel o cualquier hosting estático.

## Licencia

Contenido bajo licencia [Creative Commons BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
