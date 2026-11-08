# Aprendizaje — Fundaciones y motor de terminal

> Documento en español para poder explicar y defender la web en una entrevista.
> Cubre la primera versión: Épicas 0–3 del `docs/PLAN.md` y la base visual.
>
> **Revisión 2 (21 oct 2026):** el movimiento pasó de CSS a **Motion for React** y la web es trilingüe EN/ES/DE. Este documento sigue siendo válido para la arquitectura base; para Motion, i18n y paridad con la referencia, leer `02-motion-i18n-y-paridad.md`.

## Qué se construyó

Una web personal que se comporta como una terminal:

- Siete rutas reales: `/`, `/about`, `/projects`, `/skills`, `/experience`, `/contact`, `/blog`.
- Comandos funcionales: `help`, `ls`, `cd <sección>`, `cat <archivo>`, `whoami`, `clear`.
- Historial con ↑ ↓, autocompletado con Tab y sugerencia cuando un comando no existe.
- Contenido tipado en un único data layer y secciones con cards, chips y timeline.
- Tests de la lógica pura y del contenido; build de producción limpio.

## Cómo funciona (flujo completo)

1. `app/layout.tsx` monta `AppShell`, que renderiza la sidebar de identidad y `TerminalWindow`.
2. Cada ruta (`app/about/page.tsx`, etc.) renderiza su componente de sección. El contenido llega como `children` al shell cliente, así que la ventana de terminal no se remonta al navegar.
3. `lib/sections.ts` es el registro único: `{ id, command, path, title, description }`. La barra superior y el comando `cd` leen de ahí.
4. `lib/command.ts` parte la entrada en comando + argumentos y calcula la sugerencia por distancia de edición.
5. `lib/terminal.ts` ejecuta el comando y devuelve un resultado puro: líneas de salida, una navegación o un `clear`. No toca React.
6. `TerminalWindow` guarda las líneas y el historial, y traduce un resultado de navegación a `router.push(path)`. Al cambiar de ruta limpia la salida; el historial sobrevive porque el shell persiste.
7. `content/data.ts` es la única fuente de contenido. Ninguna sección escribe textos propios.

## Por qué así

- **Rutas reales en vez de una sola página:** cada sección tiene URL, metadata y entrada en el sitemap. Un revisor puede compartir `/projects` sin explicar comandos.
- **Lógica pura separada de React:** el parser, el registro y los comandos se prueban con Vitest sin DOM. Los tests son rápidos y fallan con un mensaje claro.
- **CSS para el movimiento:** el typewriter y el reveal se hacen con `steps()` y `transform/opacity`; cero JavaScript extra y `prefers-reduced-motion` desactiva todo. Ver `docs/decisions/0002`.
- **Métricas `null`:** un número sin medir se muestra como `pending`; el test de contenido impide publicar una cifra inventada. Ver `docs/decisions/0003`.

## Archivos clave

| Archivo | Qué mirar |
|---|---|
| `lib/sections.ts` | El registro de secciones: una entrada por sección |
| `lib/terminal.ts` | Los seis comandos y sus salidas |
| `lib/command.ts` | Parser y sugerencia por distancia de edición |
| `components/terminal/TerminalWindow.tsx` | Historial, Tab, navegación y prompt persistente |
| `content/data.ts` | Perfil, proyectos, stack, experiencia, contacto y blog |
| `tests/` | Las invariantes que mantienen el contenido honesto |

## Cómo verificarlo

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run dev
```

En el navegador:

1. Escribe `help` y pulsa Enter.
2. Escribe `cd pr` y pulsa Tab: debe completar `cd projects`.
3. Pulsa ↑: debe recuperar el comando anterior.
4. Escribe `hep`: debe sugerir `help`.
5. Recorre la página solo con Tab: los botones y enlaces deben mostrar foco visible.
6. Activa `prefers-reduced-motion` en el sistema: el typewriter debe aparecer completo, sin animación.

## Cinco preguntas de entrevista

1. **¿Por qué rutas reales y no una SPA de una sola página?**
   Porque cada sección necesita URL propia, metadata y sitemap. La terminal es la interfaz, no una excusa para perder enlaces profundos. El shell persiste en el layout para no remontar el historial.

2. **¿Cómo evitás que el contenido quede desincronizado entre la terminal y la navegación?**
   Con un registro único (`lib/sections.ts`). La nav y el comando `cd` leen la misma estructura; un test comprueba que cada sección tiene una ruta real y es alcanzable por comando y por ruta.

3. **¿Cómo probás lógica que normalmente vive dentro de un componente?**
   La saqué a funciones puras: `runCommand` recibe la entrada y un contexto y devuelve un resultado. Los tests no necesitan DOM ni mocks de React.

4. **¿Por qué no hay Framer Motion si el stack lo mencionaba?**
   Los efectos son cortos y cosméticos. CSS `steps()` + `transform/opacity` cubre el typewriter y el reveal con cero JavaScript y respeta `prefers-reduced-motion`. Si apareciera coreografía compleja, se revisa la decisión (ADR 0002).

5. **¿Cómo evitás publicar métricas falsas?**
   El tipo `Metric.value` es `string | null`; `null` se renderiza como `pending`. Un test falla si un proyecto en construcción tiene un valor numérico o si un placeholder aparece como número. La regla es: si no está medido, no se publica.

## Qué falta

- Foto real en la sidebar (hoy hay un marco con las iniciales).
- PDFs del CV en `public/cv/` (ES/EN/DE).
- Métricas reales de Caliber y Continuum (diciembre 2026).
- Épicas 4–7: pulido visual, movimiento avanzado, accesibilidad auditada, SEO final, deploy y GIF/vídeo.
