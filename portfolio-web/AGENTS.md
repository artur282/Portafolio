# AGENTS.md — Web personal (terminal)

> **Punto de entrada obligatorio.** Léelo completo antes de tocar nada.

## Qué es

Página personal de **Luis Cruz** (Backend & AI Engineer, Python y Rust) construida como una **terminal interactiva**: se navega con comandos reales (`help`, `ls`, `cd about`, `cd projects`, `cd demos`…) y cada sección se renderiza como componentes ricos, no texto plano. Presenta los cuatro proyectos publicados (**Fin**, **Aurea Studio**, **Áurea** y **OxideZap**) con sus métricas reales y enlaces a sus releases, una sección **demos** con cuatro sitios interactivos por proyecto (`/<locale>/demos/<project>`) simulados en el navegador con datos de ejemplo y un recorrido guiado paso a paso con **Driver.js** que cubre problema, flujo, funcionalidad, justificación del stack y capturas de referencia, la trayectoria, el CV descargable y el blog. Se despliega como export estático en **GitHub Pages** en `https://artur282.github.io/Portafolio/`.

Concepto propio inspirado en anuppradhan.in; identidad, código y contenido propios. Capturas de referencia en `docs/design-references/anuppradhan/`.

**Stack:** Next.js 16 (App Router, static export) · React 19 · TypeScript · Tailwind v4 · Motion for React · GitHub Pages.

**Presupuesto: 0,00 €.**

## Estado (2026-10-21)

- **Fase: primera versión funcional + revisión 2.** Código, tests, Motion, rutas trilingües (`/en`, `/es`, `/de`), ADRs y learning docs en el repo. El repo público sigue previsto para **diciembre 2026**.
- Revisión 2: Motion para transiciones/typewriter/cards, traducciones completas EN/ES/DE, paridad con la referencia analizada con Playwright, foto real, cita personal y CV público en español. Ver `docs/odd/personal-site.md` y `docs/learning/02-motion-i18n-y-paridad.md`.
- Los planes anteriores de esta carpeta están en `docs/_archive/` (era NexusBoard/Cortex, superada).
- Fuente de verdad del portafolio: `PLAN.md` (raíz de `portafolio/`).

## Orden de lectura

1. `docs/PLAN.md` ← qué construir
2. `docs/STANDARDS.md` ← cómo se mide y se presenta
3. `docs/DESIGN.md` ← tokens, tipografía y componentes
4. `docs/design-references/` ← capturas de referencia (anuppradhan, raycast, stripe, vercel)

## Reglas de oro

1. **Contenido real, nunca inventado.** Las métricas salen de los README de Fin, Aurea Studio, Áurea y OxideZap; si un dato no existe todavía, se marca `TODO(metrics)` y no se publica un número.
2. **La terminal es real**: comandos que funcionan, historial y teclado. No es una imagen de una terminal.
3. **Evidencia primero**: cada proyecto muestra sus números y enlaces vivos (repo, demo, vídeo) con estado honesto.
4. **Simple y rápido gana**: Lighthouse ≥95 en las cuatro categorías. Una web lenta o con enlaces rotos perjudica más que no tenerla.
5. **Accesibilidad**: contraste AA, navegación completa por teclado, focus visible, `prefers-reduced-motion` respetado.
6. **Mobile-first**: la mayoría de quien revisa abre desde el móvil; la sidebar colapsa con elegancia.
7. **Interfaz trilingüe EN/ES/DE** (el comando de terminal se queda en inglés); documentación de aprendizaje en español; CV en ES/EN/DE.
8. `content/` (data layer) es la **única fuente de contenido**; ninguna sección hardcodea textos.
9. `skills/` es material local de apoyo para agentes: **no forma parte del repo público** (queda fuera cuando se cree el repo en diciembre).

## Definición de Hecho

Build limpio · CI verde · Lighthouse ≥95 ×4 · terminal navegable con teclado · contenido real sin placeholders · enlaces vivos · CV descargable · desplegada en Vercel · README con decisiones · learning docs · commit hecho.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
