# AGENTS.md — Web personal

> **Punto de entrada obligatorio.**

## Qué es

Página personal de **Luis Cruz** (backend & AI engineer, Python y Rust) que presenta **NexusBoard** y **Cortex** con sus métricas reales, su trayectoria, el CV descargable y los enlaces al blog. Objetivo: que quien contrata entienda en 30 segundos qué sabe hacer.

**Stack:** Vite · React 18 + TS · Tailwind v4 · GSAP (con skills) · react-i18next · Cloudflare Pages.

**Presupuesto: 0,00 €.**

## Estado (2026-10-13)

- **Fase: planificación.** Sin código, sin git y sin repos en esta carpeta todavía.
- El repo público se crea en **diciembre 2026**, junto con el código.
- Foco actual (oct–nov): preparación — perfil y ofertas (`perfil/`).
- Fuente de verdad obligatoria antes de tocar nada: `PLAN-PORTAFOLIO.md` y `datos/` (raíz de `portafolio/`).

## Orden de lectura

1. `docs/PLAN.md` ← qué construir
2. `docs/STANDARDS.md` ← cómo debe verse y medirse
3. `docs/design-references/` ← lenguajes visuales de referencia (Vercel, Raycast, Stripe)
4. `skills/` ← GSAP y React antes de escribir código

## Reglas de oro

1. **Contenido real, nunca inventado.** Todas las métricas salen de los README de NexusBoard y Cortex. Si un dato no existe todavía, se marca `TODO(metrics)` y no se publica.
2. **Simple y rápido gana.** La investigación es explícita: una web llamativa pero lenta o con enlaces rotos **perjudica** más de lo que ayuda. Prioriza claridad y velocidad.
3. **GSAP con disciplina**: `useGSAP` con scope y cleanup, solo `transform`/`opacity`, respeto a `prefers-reduced-motion`. Leer `skills/gsap-performance/` antes de animar.
4. **i18n ES/EN/DE** con paridad de claves verificada por test.
5. **Accesibilidad**: contraste AA, navegación por teclado, alt en imágenes, focus visible.
6. **Mobile-first**: la mayoría de quien revisa abre desde el móvil.
7. Los "nombres de los proyectos" y sus métricas cambian cuando cambian los proyectos: mantén `src/data.ts` como única fuente de contenido.

## Definición de Hecho

Build limpio · Lighthouse ≥95 en las cuatro categorías · trilingüe verificado · contenido real sin placeholders sin marcar · enlaces vivos · CV descargable · desplegada y accesible · README con decisiones · commit hecho.
