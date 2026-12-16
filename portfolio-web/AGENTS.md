# AGENTS.md — Portfolio site (technical dossier)

> **Punto de entrada obligatorio.** Léelo completo antes de tocar nada.

## Qué es

Página personal de **Luis Cruz** (Backend & AI Engineer, Python y Rust). Es un **dossier técnico interactivo de una sola página** servido en la raíz del sitio (`/` y `https://artur282.github.io/Portafolio/`). Reemplazó por completo la web terminal anterior, sus rutas localizadas (`/en`, `/es`, `/de`), las páginas de demos (`/<locale>/demos/<project>`) y los prototipos v1/v2 anteriores. No existen rutas separadas por idioma ni páginas de demo.

**Stack:** Next.js 16.5.2 (App Router, static export) · React 19 · TypeScript · Tailwind v4 · Motion for React · Driver.js · React Flow (`@xyflow/react`) · Rive (`@rive-app/react-canvas`) · MDX (`@next/mdx`) · Vitest · GitHub Pages.

**Presupuesto: 0,00 €.**

## Dónde está cada cosa

- `app/page.tsx` — única página: monta `PrototypeV2App` con contenido ES/EN/DE.
- `app/layout.tsx`, `app/globals.css`, `app/prototipo-v2.css` — metadata, base mínima y sistema visual `.p2-*` con fuentes self-hosted.
- `components/prototipo-v2/` — shell cliente, mapa del sistema, explorador de arquitectura React Flow estandarizado, tour Driver.js, lightbox de imágenes, StackLab animado con escenas basadas en logos oficiales (`TechScenes.tsx` + `techLogosData.ts`), panel Rive, lector MDX con labs de sync/búsqueda/pipeline, bench de demos, secciones e íconos. Los logos se referencian desde `public/tech-logos/` y colecciones CC0/MIT; no inventar formas abstractas para tecnologías.
- `content/site/{es,en,de}.ts` + `content/shared.ts` — contenido localizado y hechos compartidos.
- `content/prototipo-v2/{fin-sync,fin-hybrid-search,aurea-audiobooks}-{es,en,de}.mdx` — tres notas técnicas interactivas.
- `lib/prototipo-v2-copy.ts`, `lib/prototipo-v2-interactions.ts` — copys de UI e interacciones en ES/EN/DE.
- `public/cv/`, `public/demos/`, `public/rive/`, `cv/` — CV públicos ES/EN/DE y sus fuentes HTML, media de releases y runtime Rive con licencias; fuentes en `app/fonts/`.

## Reglas de oro

1. **Contenido real, nunca inventado.** Métricas desde READMEs/evidencia de Fin, Aurea Studio, Áurea y OxideZap; lo no medido queda `null` y se muestra pendiente.
2. **Evidencia primero**: cada proyecto muestra números, links vivos, notas y su explorador de arquitectura interactivo.
3. **Simple y rápido gana**: sin JS innecesario en el primer render; React Flow, Rive y notas se cargan de forma diferida cuando corresponde.
4. **Accesibilidad**: contraste AA, navegación por teclado, focus visible, diálogo nativo y `prefers-reduced-motion` respetado en todas las animaciones.
5. **Mobile-first**: sin overflow horizontal; el menú móvil bloquea y libera el scroll correctamente.
6. **Interfaz trilingüe ES/EN/DE** dentro de la misma página; no crear rutas de idioma ni de demos.
7. **Solo información profesional**: nada de foto personal, ubicación personal ni datos de mudanza; el test de copy v2 lo verifica.
8. **No usar `publicPath` para links externos**; usarlo solo para assets/links estáticos sujetos a `basePath`.
9. **No reactivar** la terminal, las rutas `/[locale]`, las páginas `/demos/[project]`, ni los prototipos v1/v2.

## Comandos

```bash
npm run dev          # http://localhost:3000/
npm run build        # export estático (NEXT_PUBLIC_BASE_PATH=/Portafolio en Pages)
npm run lint
npm run typecheck
npm test
```

## Definición de Hecho

Lint, typecheck, tests y build limpios · solo la página raíz interactiva y metadata/404 · enlaces y media verificados · accesible con teclado y movimiento reducido · deploy en GitHub Pages verde.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
