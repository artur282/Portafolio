# Web personal (terminal) — Plan de implementación

> Ejecutar **tarea por tarea**, en orden. Una tarea = un commit. Ninguna épica se cierra sin su documento de aprendizaje (`docs/learning/`).
>
> **Actualización 21 oct 2026 (revisión 2):** la web es trilingüe EN/ES/DE con rutas reales, usa **Motion for React** (sucesor de Framer Motion) y adopta paridad funcional con `anuppradhan.in` (cards de proyectos con clone/copy, skills expandibles, set ampliado de comandos, copy de email). El `ai` queda como stub honesto: no hay backend de IA. Ver `docs/odd/personal-site.md` y `docs/learning/02-motion-i18n-y-paridad.md`.
>
> **Actualización 15 dic 2026 (revisión 3):** contenido actualizado a los cuatro proyectos publicados — Fin (v0.1.4), Aurea Studio (v1.12.0), Áurea (v1.5.5) y OxideZap (v0.1.8) — con métricas medidas, enlaces a releases, sección nativa (Kotlin/Rust/GPUI/egui/Tauri), CV público 2027 y posts planificados sobre los proyectos reales.
>
> **Actualización 15 dic 2026 (revisión 4):** demos convertidas en sitios interactivos por proyecto (`/<locale>/demos/<project>`) con simulaciones en el navegador y recorrido guiado con **Driver.js** (EN/ES/DE), más export estático a GitHub Pages con `basePath=/Portafolio`.

**Objetivo:** una terminal interactiva que presenta a Luis Cruz, sus proyectos con métricas reales y demos, la trayectoria, el CV descargable (ES/EN/DE) y el blog. Un revisor entiende todo en **60 segundos, sin instrucciones**.

**Arquitectura en una frase:** shell de terminal simulado (comandos ↔ rutas ↔ secciones) con sidebar de identidad, contenido tipado en un único data layer, y despliegue estático en Vercel.

**Estructura:**
```
portfolio-web/
  app/                 # App Router: rutas por sección (+ api/ para fase 2)
  components/          # terminal/ · sections/ · sidebar/
  content/             # data.ts (fuente única) · posts/ (blog)
  public/cv/           # CV ES/EN/DE (PDF)
  docs/{PLAN,STANDARDS,DESIGN}.md
  docs/decisions/      # ADRs
  docs/learning/       # en español
  skills/              # apoyo local para agentes (NO va al repo público)
```

**Principio de evidencia:** cada sección muestra algo verificable (métricas reales, enlaces vivos, estado honesto). Nada decorativo sin función.

---

## Épica 0 — Fundaciones

### T0.1 Scaffold y sistema base
- Next.js 16 + TS + Tailwind v4; tokens base de `docs/DESIGN.md`; fuentes monospace locales.
- **Verificar:** `npm run build` limpio.

### T0.2 CI desde el primer commit ⭐
- `.github/workflows/ci.yml`: lint + typecheck + build. Badge en README.
- **Verificar:** PR de prueba con CI verde.

### T0.3 Layout base + metadata
- Shell raíz (sidebar + ventana de terminal vacía), metadata y favicon.
- **Verificar:** navegable en móvil y desktop.

### T0.4 Baseline de rendimiento
- Lighthouse en vacío: ≥95 en las cuatro categorías antes de agregar contenido.
- **Verificar:** captura guardada en el repo.

## Épica 1 — Motor de terminal ⭐

### T1.1 Parser de comandos + historial
- Parser (comando + argumentos), historial navegable con flechas, Tab con autocompletado básico.

### T1.2 Registry de secciones
- Una sección = `{ comando, ruta, componente, título }`. `cd <sección>` navega; los botones del nav ejecutan el mismo registry.
- **Test:** toda sección del registry es alcanzable por comando y por ruta.

### T1.3 Comandos base
- `help`, `ls`, `cd <sección>`, `cat <archivo>`, `clear`, `whoami`.
- **Test:** cada comando devuelve salida esperada; comando desconocido → sugerencia.

### T1.4 Navegación accesible
- Nav superior clickeable + teclado completo (foco visible, orden lógico).
- **Verificar:** recorrido completo sin mouse.

## Épica 2 — Contenido real

### T2.1 Data layer único
- `content/data.ts` tipado: bio, stack, proyectos, trayectoria, contacto, blog. Fuente única para todas las secciones.
- **Test:** tipos estrictos; sin strings de contenido fuera del data layer.

### T2.2 Proyectos
- **Fin**, **Aurea Studio**, **Áurea** y **OxideZap** (repositorios y releases publicados). Cada uno: pitch, stack en chips, métricas medidas en su README, estado honesto y enlaces al repositorio y última release.
- **Regla:** ninguna métrica inventada; placeholder marcado y no publicado como número.

### T2.3 Trayectoria y contacto
- Alcaraván · CEDTEC · CANTV · Siembra TV; contacto: LinkedIn, GitHub, email, CV (ES público; EN/DE pendientes).

### T2.4 Test de integridad
- Test que verifica que todos los enlaces del data layer responden (o están marcados como pendientes) y que no hay `TODO(metrics)` presentado como número.
- **Motivo:** enlaces rotos y cifras inventadas generan más desconfianza que no tener web.

## Épica 3 — Secciones

### T3.1 welcome + about
- Mensaje de bienvenida con personalidad; bio en 3 líneas + stack por categorías (sin barras ni porcentajes).

### T3.2 projects
- Cards ricas: chips de stack, métricas destacadas, enlaces (repo/demo/vídeo), badge de estado.

### T3.3 skills
- Categorías en formato tarjetas de terminal; sin porcentajes.

### T3.4 experience
- Timeline: empresa, rol, fechas, duración, bullets con logros medibles.

### T3.5 contact
- Cards de email/ubicación/CV + enlaces sociales.

### T3.6 blog
- Índice con dos posts técnicos planificados sobre Fin (sync) y Áurea/Aurea Studio (audiolibros offline); hasta entonces, sección honesta con fecha.

## Épica 4 — Identidad visual

### T4.1 Sidebar
- Foto con marco de terminal, nombre, rol, cita personal y detalle vertical; en móvil colapsa.
- **Verificar:** legible y sin overflow en 360px de ancho.

### T4.2 Tokens y componentes
- Implementar `docs/DESIGN.md`: prompt, nav buttons, cards, chips, timeline, status footer.

### T4.3 Responsive mobile-first
- Terminal primero; nav scrollable; touch targets ≥44px.

### T4.4 Fondo y chrome
- Grid sutil de fondo; barra con semáforos macOS; sin efectos que distraigan.

## Épica 5 — Movimiento

### T5.1 Typewriter
- Bienvenida con efecto typewriter + cursor parpadeante.

### T5.2 Reveal por sección
- Al cambiar de sección, reveal con transform/opacity (150–400ms).

### T5.3 Efectos sutiles (opcional)
- Scanline/matrix muy sutil, apagable; solo si no compromete rendimiento.

### T5.4 Disciplina
- Solo `transform`/`opacity`; `prefers-reduced-motion` → todo instantáneo; sin fugas al desmontar.
- **Verificar:** 60 fps y sin duplicados al remontar.

## Épica 6 — Calidad

### T6.1 Accesibilidad
- AA de contraste, foco visible, roles ARIA correctos en la terminal.
- **Verificar:** axe sin violaciones críticas.

### T6.2 SEO
- Metadata por sección, Open Graph, sitemap, robots.

### T6.3 Rendimiento
- Lighthouse ≥95 ×4 con contenido real; fuentes locales; sin dependencias pesadas innecesarias.

### T6.4 Prueba en móvil real
- Navegación completa en un teléfono; con `prefers-reduced-motion` activo.

## Épica 7 — Deploy y cierre

### T7.1 Deploy
- Vercel (free) con build automático y headers de caché/seguridad.
- **Verificar:** URL pública accesible.

### T7.2 CV descargable
- CV público en español en `public/cv/Luis_Cruz_CV_ES.pdf` (versión sin cédula, dirección, teléfono ni anexos). EN/DE pendientes.

### T7.3 Cierre documental
- README con stack y decisiones · `docs/learning/00-mapa-del-repo.md` + `99-preparacion-entrevista.md` (pitch de 30 s de la web).

### T7.4 GIF y vídeo
- GIF de 10–15 s (comando → sección con métricas) y vídeo de 45–90 s.

---

## Recortes si diciembre aprieta (en este orden)

1. T5.3 efectos opcionales → solo typewriter y reveals
2. Comandos extra (`neofetch`, `cowsay`, `banner`) → fase 2
3. Blog MDX completo → índice con enlaces externos
4. Comando `ai` → fase 2 (API route)

**Nunca recortar:** terminal funcional, contenido real, accesibilidad, Lighthouse ≥95, CV descargable, mobile-first.
