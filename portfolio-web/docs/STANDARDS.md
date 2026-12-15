# Web personal (terminal) — Estándares obligatorios

> Todo entregable cumple estos estándares. La investigación es explícita: una web llamativa pero lenta o con enlaces rotos **perjudica más** que no tener web.

## 1. Contenido real, nunca inventado

- Toda métrica sale de los README de los cuatro proyectos publicados (Fin, Aurea Studio, Áurea y OxideZap). Si un dato no existe: `TODO(metrics)` en el repo y **no se publica un número**.
- Test de integridad: todos los enlaces del data layer responden (o están marcados como pendientes); ningún placeholder presentado como número.
- Estado honesto de cada proyecto ("en construcción", "desplegado", …): nunca capturas de lo que no existe.
- Las demos interactivas son simulaciones en el navegador etiquetadas como tales (solo datos de ejemplo, sin backend ni cuentas reales), con recorrido guiado trilingüe y referencia al repositorio/release publicado.

## 2. La terminal es real

- Comandos funcionales (`help`, `ls`, `cd`, `cat`, `clear`, `whoami`), historial, Tab, teclado completo.
- Secciones como componentes ricos (cards, chips, timeline) — no texto plano.
- El nav superior y los comandos ejecutan el MISMO registry de secciones.

## 3. Evidencia en pantalla

- Cada proyecto: pitch, 3–4 métricas reales, stack en chips, enlaces vivos (repo, demo, vídeo) y badge de estado.
- La página enlaza al repositorio y a la última release de cada proyecto; cada métrica publicada se puede rastrear a su README.

## 4. Rendimiento y accesibilidad

- Lighthouse ≥95 en las cuatro categorías (evidencia con captura en el repo).
- AA de contraste · navegación por teclado · focus visible · alt en imágenes.
- `prefers-reduced-motion`: todo instantáneo. Animaciones solo `transform`/`opacity`, sin fugas.
- Mobile-first: la mayoría de quien revisa abre desde el móvil.

## 5. Idiomas

- Interfaz **trilingüe EN/ES/DE** con rutas reales (`/en`, `/es`, `/de`); los comandos de terminal se mantienen en inglés. Documentación de aprendizaje en **español**; CV descargable en **ES público** (EN/DE pendientes).
- Toda traducción es completa: navegación, secciones, experiencia, proyectos, metadata y mensajes del terminal. No se aceptan fallbacks parciales.

## 6. SEO e higiene

- Metadata por sección, Open Graph, sitemap, robots.
- Sin secretos; LICENSE; rama `main`; `skills/` fuera del repo público.

## 7. Documentación

- README con stack y decisiones.
- `docs/learning/00-mapa-del-repo.md` y `99-preparacion-entrevista.md`: cómo explicar la web en 30 segundos y los 3 números que hay que recordar de los proyectos.

## Definición de Hecho

Build limpio · CI verde · Lighthouse ≥95 ×4 · terminal navegable con teclado · contenido real sin placeholders · enlaces vivos · CV descargable · desplegada · README con decisiones · learning docs · commit hecho.
