# Aprendizaje — Motion, i18n y paridad con la referencia

> Revisión 2 de la web personal. Cubre los tres pedidos del 21 oct 2026: Motion, traducciones EN/ES/DE y análisis de `anuppradhan.in` con Playwright.

## Qué se construyó

- **Motion for React** (`motion`) en lugar de CSS para las animaciones interactivas.
- **Tres idiomas completos** con rutas reales: `/en`, `/es`, `/de`; el idioma se cambia sin perder la sección.
- **Paridad funcional** con la referencia: cards de proyectos con cabecera de terminal, `git clone` y copiar; skills como terminales expandibles; comandos nuevos; copiar email; chrome y grid del terminal.
- Tests de paridad entre idiomas: los hechos estructurales (ids, links, stacks, métricas) son idénticos en los tres.

## Cómo funciona Motion

1. `components/terminal/TerminalWindow.tsx` imprime la salida como HTML plano, sin `AnimatePresence` ni fades: al pulsar Enter, el eco del comando y su resultado aparecen en el mismo frame. `cd` y los enlaces de navegación cambian de sección al instante, como un shell real.
2. `components/sections/Typewriter.tsx` anima el ancho de un `motion.span` hasta `text.length` caracteres y un cursor con opacidad repetida.
3. `components/sections/SkillGrid.tsx` usa `layout` + `AnimatePresence` para expandir/contraer cada panel.
4. `ProjectCard` y `CopyButton` usan `motion` para hover y feedback.
5. Todo consulta `useReducedMotion`; si está activo, la duración es 0 y el contenido aparece completo.

## Cómo funciona i18n

- `app/[locale]/layout.tsx` valida el locale con `generateStaticParams`; las siete secciones viven bajo `app/[locale]/…`.
- `content/site/{en,es,de}.ts` contiene todo el texto de secciones; `content/terminal/{en,es,de}.ts` contiene ayuda, errores y archivos virtuales del terminal.
- `content/shared.ts` guarda lo que no cambia entre idiomas: links, stacks, CV, ítems de skills.
- `lib/i18n.ts` resuelve `localizePath` y `switchLocalePath`; el switcher del chrome conserva la sección actual.
- `lib/metadata.ts` genera título, descripción, canonical y `hreflang` por página; `app/sitemap.ts` lista las 21 URLs.
- Los comandos (`cd`, `cat`, `neofetch`…) siguen en inglés, como en un shell real; las descripciones y salidas se traducen.

## Qué se tomó de `anuppradhan.in` (Playwright)

Analicé la home, las secciones, el blog, el terminal y sus comandos con Playwright:

- Nav funcional con `help`, `about`, `projects`, `skills`, `experience`, `contact`, `clear`, `blog`.
- Proyectos paginados, con cabecera de terminal, `git clone` + copiar, links vivos y estado.
- Skills como seis terminales expandibles con un comando por categoría.
- Comandos: `ls`, `pwd`, `cd`, `cat`, `whoami`, `date`, `cal`, `echo`, `history`, `man`, `neofetch`, `cowsay`, `ai`, `blog`, `clear`, `sudo`, `exit` (entre otros).
- Contacto con copiar email, ubicación, CV y redes.
- `ai` en la referencia **fallaba** ("AI temporarily unavailable"); no se copió como promesa.

## Qué no se copió

- **Backend de IA:** no hay API key ni presupuesto; `ai` responde con una limitación honesta.
- **Blog real:** no hay posts escritos; se mantienen los dos planificados para enero 2027.
- **Paginación:** hay cinco proyectos, no diez; mostrarlos todos es más útil que inventar páginas.
- **Foto y cita personal:** la foto y la cita llegaron después; el sidebar usa el retrato real y una cita sobre sistemas medidos (traducida a los tres idiomas).
- **Métricas:** siguen en `pending` hasta diciembre.

## Archivos clave

| Archivo | Qué mirar |
|---|---|
| `app/[locale]/layout.tsx` | Validación de locale y shell |
| `lib/i18n.ts` | Rutas localizadas y cambio de idioma |
| `content/site/en.ts` · `es.ts` · `de.ts` | Contenido completo por idioma |
| `content/terminal/*.ts` | Ayuda y errores del terminal por idioma |
| `components/sections/Typewriter.tsx` | Typewriter con Motion |
| `components/sections/SkillGrid.tsx` | Skills expandibles |
| `components/terminal/TerminalWindow.tsx` | Transiciones, historial, Tab, switcher |
| `lib/terminal.ts` | Comandos y resultados puros |
| `tests/i18n.test.ts` | Paridad estructural entre idiomas |

## Cómo verificarlo

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run dev
```

En el navegador:

1. Abre `/en`, `/es` y `/de`: el `<html lang>` y los títulos cambian.
2. En `/es/projects`, pulsa `DE` en el chrome: debe ir a `/de/projects`.
3. En `/es`, escribe `cd skills` y Enter: navega a `/es/skills`.
4. En `/es/skills`, pulsa una tarjeta: se expande/contrae con animación.
5. En `/de/projects`, pulsa `kopieren`: el comando se copia y el botón dice `kopiert`.
6. Activa `prefers-reduced-motion`: el typewriter aparece completo y las transiciones son instantáneas.
7. Escribe `neofetch`, `cal`, `cowsay hola`, `ai hola` y `help`: todas las salidas se traducen.

## Cinco preguntas de entrevista

1. **¿Por qué Motion y no CSS?**
   La primera versión era CSS puro y funcionaba, pero la superficie de interacción creció: typewriter, paneles expandibles, hover de cards y feedback de copia. Motion da una API declarativa y `layout` para los paneles. La terminal se dejó **sin animación** a propósito: un shell real imprime y cambia de directorio al instante. El coste se midió: Lighthouse sigue en 97–99 de performance.

2. **¿Cómo evitás que las traducciones se desincronicen?**
   `content/shared.ts` guarda los hechos que no cambian (ids, links, stacks, CV). Los tests de paridad comparan los tres idiomas y fallan si un proyecto, stack o link falta. Las traducciones vacías también fallan.

3. **¿Por qué rutas `/[locale]` y no un toggle en cliente?**
   Porque cada sección necesita URL canónica, metadata propia y `hreflang`. Un toggle de cliente no da URLs compartibles ni indexables. El coste es mover las páginas bajo `app/[locale]`, pero el shell persiste.

4. **¿Qué hacía la referencia que no copiaste?**
   El asistente `ai` (allí fallaba), el blog real y la paginación. La foto y la cita se incorporaron después con material del dueño; copiar la apariencia sin el contenido habría sido una promesa vacía, y el `ai` quedó como stub honesto y el blog como "planificado".

5. **¿Cómo se comporta con `prefers-reduced-motion`?**
   `useReducedMotion` pone las duraciones en 0 y el typewriter aparece completo; la regla CSS global también reduce animaciones. La accesibilidad se audita con Lighthouse (100) y se prueba con un contexto de Playwright con `reducedMotion: "reduce"`.

## Qué falta

- CV PDF en inglés y alemán (el español público ya está disponible).
- Métricas de Caliber y Continuum (diciembre 2026).
- Deploy en Vercel, GIF y vídeo.
- Un backend real para `ai` si alguna vez entra en el alcance.
