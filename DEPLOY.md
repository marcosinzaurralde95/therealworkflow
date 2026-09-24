# Guía de Despliegue - IA Tools 2026

El proyecto genera un sitio **estático** (`npm run build` → carpeta `dist/`), desplegable en cualquier hosting estático.

## Opción 1: Netlify (recomendada)

El repo incluye `netlify.toml` ya configurado (`command = "npm run build"`, `publish = "dist"`):

1. Conecta el repositorio en [Netlify](https://app.netlify.com/) (**Add new site → Import an existing project**).
2. Netlify detecta el build command y la carpeta de publicación automáticamente.
3. Cada push a `main` despliega de forma automática.

Despliegue manual alternativo: ejecuta `npm run build` y arrastra la carpeta `dist` a [Netlify Drop](https://app.netlify.com/drop).

## Opción 2: Vercel

1. Instala la CLI una vez: `npm i -g vercel` (o conecta el repo desde el dashboard de Vercel).
2. Ejecuta `vercel` para preview o `vercel --prod` para producción.
3. Framework preset: **Vite** (build `npm run build`, output `dist`).

## Opción 3: GitHub Pages

1. Ejecuta `npm run build`.
2. Publica el contenido de `dist/` con cualquier action de GitHub Pages (p. ej. `actions/upload-pages-artifact` + `actions/deploy-pages`).

## Verificación pre-deploy

```bash
npm run lint   # sin errores
npm test       # tests en verde
npm run build  # genera dist/ correctamente
```
