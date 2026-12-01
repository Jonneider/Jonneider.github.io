# Portafolio — Jonneider Almeida

Sitio personal de **Jonneider Almeida**, TSU en Análisis y Diseño de Sistemas. Reúne los tres proyectos públicos, el método de trabajo, las herramientas y los datos de contacto, en español e inglés.

**En línea:** [jonneider.github.io](https://jonneider.github.io/)

![Vista previa del portafolio](docs/preview.png)

## Contenido

- **Hero:** propuesta de valor, ubicación, disponibilidad y descarga del CV en el idioma activo.
- **Proyectos:** SIGED (análisis), NexoFactura (full stack) y DocuMind (IA), cada uno con problema, solución, decisiones técnicas, métricas, stack y enlaces a demo y código.
- **Método:** cuatro etapas con el entregable concreto de cada una.
- **Herramientas:** agrupadas por área, sin listas infladas.
- **Perfil:** experiencia de pasantía, proyectos propios, formación y graduación.
- **Contacto:** correo, GitHub, LinkedIn, WhatsApp y disponibilidad.

El selector **ES / EN** traduce todo el contenido y actualiza `lang`, título y metadatos del documento. La preferencia se guarda en `localStorage`.

## Stack

| Capa | Tecnología |
| --- | --- |
| Interfaz | React 19, TypeScript estricto, Vite 8, Tailwind CSS 4 |
| Tipografía | Fraunces Variable (títulos), Inter Variable (texto) vía Fontsource |
| Iconos | lucide-react + SVG propios para GitHub y LinkedIn |
| Estilos | Tokens de Tailwind 4 (`@theme`), utilidades propias y modo de movimiento reducido |
| Despliegue | GitHub Pages con GitHub Actions |

Sin backend, sin analítica y sin dependencias de CDN en tiempo de ejecución.

## Desarrollo

Requiere Node 22 o superior.

```bash
npm install
npm run dev        # http://localhost:5174
npm run build      # typecheck + build de producción
npm run preview    # sirve dist/ en http://localhost:5175
```

## Estructura

```
src/
  content.ts         Todo el texto en español e inglés, proyectos y rutas del CV
  App.tsx            Idioma, metadatos del documento y composición
  components/
    Nav.tsx          Navegación fija, selector de idioma y menú móvil
    Hero.tsx         Presentación, retrato y cifras
    Work.tsx         Los tres casos con capturas y enlaces
    Method.tsx       Proceso de trabajo
    Skills.tsx       Herramientas por área
    Profile.tsx      Experiencia, formación e idiomas
    Contact.tsx      Correo y perfiles
    Footer.tsx
    icons.tsx        GitHub y LinkedIn (lucide no incluye marcas)
public/
  projects/          Capturas de los tres proyectos
  cv/                Currículum en PDF (ES y EN)
  portrait.png       Retrato
  og.png             Tarjeta social 1200 × 630
  favicon.svg
```

## Accesibilidad

- Enlace para saltar al contenido y foco visible en todos los controles.
- Navegación con `aria-expanded` y cierre del menú móvil al elegir un destino.
- Selector de idioma con `aria-pressed`, sección de contacto con enlaces etiquetados.
- Contraste alto y soporte de `prefers-reduced-motion`.

## Contenido y mantenimiento

Todo el texto vive en `src/content.ts`. Para actualizar un proyecto, una métrica o el CV basta con editar ese archivo; el tipo `Copy` obliga a mantener la paridad entre español e inglés.

Los PDF se generan desde `../cv`:

```bash
# Requiere Playwright instalado (se usa el del proyecto DocuMind)
NODE_PATH=../projects/documind/node_modules node ../cv/build-cv.cjs
```

## Despliegue

El workflow `.github/workflows/deploy.yml` compila y publica `dist/` en GitHub Pages en cada push a `main`. El repositorio debe llamarse `Jonneider.github.io` para servirse en la raíz del dominio.

## Licencia

MIT © 2026 Jonneider Almeida.
