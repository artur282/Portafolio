# Web personal — Plan de implementación

> Ejecutar tarea por tarea. Cumple `docs/STANDARDS.md` en todo lo aplicable.

**Objetivo:** una página rápida y limpia que presente **NexusBoard** y **Cortex** con sus métricas reales, permita descargar el CV en tres idiomas y enlace al blog.

**Stack:** Vite · React 18 + TS · Tailwind v4 · GSAP (gratis, con skills) · react-i18next · Recharts opcional · Cloudflare Pages.

**Principio rector:** la investigación es clara — la web pesa mucho menos de lo que se cree, y **una web mala o incompleta perjudica**. Por eso: simple, honesta, rápida, sin nada inventado.

---

## Épica 1 — Base

### T1.1 Scaffold y sistema de diseño
- Vite + React + TS, Tailwind v4, fuentes locales (Space Grotesk + Inter).
- `DESIGN.md` propio (tokens, escala tipográfica, espaciado) usando como referencia `docs/design-references/`.
- **Verificar:** build limpio y Lighthouse ≥95 sin contenido aún.

### T1.2 Contenido real (`src/data.ts`)
- Un único archivo con todo el contenido en los tres idiomas:
  - **bio** (3 líneas): backend + AI engineer, Python y Rust, España feb 2027
  - **stack** por categorías (sin porcentajes ni barras)
  - **proyectos**: NexusBoard y Cortex, cada uno con qué es, stack, **métricas reales** (leídas de sus README), enlaces a repo/demo/vídeo
  - **trayectoria**: CEDTEC → Alcaravan → España
  - **blog**: enlaces a los dos posts técnicos
  - **contacto**: LinkedIn, GitHub, email, CV descargable
- **Regla:** si una métrica todavía no existe, se marca `TODO(metrics)` y **no se publica un número inventado**.

## Épica 2 — Secciones

### T2.1 Estructura
- Hero · Stack · Proyectos (2 bloques extensos) · Trayectoria · Blog · Contacto.
- Navegación con scroll-spy; responsive mobile-first (la mayoría de reclutadores abre en móvil).
- **Verificar:** navegable con teclado, contraste AA, focus visible.

### T2.2 Proyectos
- Cada proyecto: pitch, problema que resuelve, 3-4 métricas destacadas, stack en chips, y enlaces (repo, demo, vídeo).
- Sin capturas falsas: si aún no hay demo, se indica el estado real.

### T2.3 CV descargable
- PDFs ES/EN/DE en `public/cv/` (generados por el dueño; no se generan aquí).

## Épica 3 — Animación con GSAP

> Leer `skills/gsap-performance/`, `skills/gsap-scrolltrigger/` y `skills/gsap-react/` **antes** de escribir animaciones.

### T3.1 Animaciones de entrada
- Hero: SplitText con stagger y una línea decorativa que se dibuja.
- ScrollTrigger: revelado por sección, con batch para las listas.

### T3.2 Interacciones
- Contadores animados en las métricas de los proyectos (de 0 al valor real).
- Flip al filtrar proyectos (Todos / Python / Rust) si hay filtro.

### T3.3 Disciplina de rendimiento
- Solo `transform` y `opacity`; `will-change` puntual.
- `useGSAP` con scope y cleanup (obligatorio, evita fugas en StrictMode).
- `prefers-reduced-motion`: todo instantáneo. ScrollSmoother desactivado en táctil.
- **Verificar:** 60 fps en el panel de rendimiento y sin duplicados al remontar.

## Épica 4 — i18n e integridad

### T4.1 i18n ES/EN/DE
- `react-i18next` con locales completos; selector persistido; detección del idioma del navegador.
- **Test:** paridad de claves entre los tres idiomas (falla si falta alguna).

### T4.2 Integridad de datos
- Test que verifica que todos los enlaces de `src/data.ts` responden (o están marcados como pendientes) y que **ninguna métrica es un placeholder sin marcar**.
- **Motivo:** la investigación es explícita — enlaces rotos o cifras inventadas generan más desconfianza que no tener web.

## Épica 5 — Despliegue y cierre

### T5.1 Despliegue
- Cloudflare Pages con build automático; cabeceras de caché y seguridad.
- **Verificar:** URL pública accesible y build reproducible en CI.

### T5.2 Auditoría final
- Lighthouse ≥95 en las cuatro categorías (evidencia con captura en el repo).
- Sin violaciones críticas de accesibilidad (axe).
- Prueba en móvil real y con `prefers-reduced-motion` activo.

### T5.3 Cierre documental
- README con el stack y las decisiones.
- `docs/learning/99-preparacion-entrevista.md`: cómo explicar la web en 30 segundos y los tres números que debe recordar de los proyectos.

---

## Recortes si aprieta el tiempo (en este orden)

1. Épica 3.2 (interacciones avanzadas) → dejar solo animaciones de entrada
2. T2.2 → métricas en texto en vez de contadores animados
3. Recharts → omitir gráficos

**Nunca recortar:** contenido real y honesto, i18n trilingüe, CV descargable, Lighthouse ≥95, integridad de enlaces.
