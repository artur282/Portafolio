# Web personal — Sistema de diseño

> Tokens y reglas visuales. Base: capturas de anuppradhan.in (`docs/design-references/anuppradhan/`), con identidad y decisiones propias.

## Concepto

Terminal interactiva sobre fondo oscuro con sidebar de identidad. El contenido **es** la terminal: prompt, comandos, salidas ricas. La página no explica que es una terminal — se comporta como una.

## Tokens

| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#0d0d0d` | Fondo general |
| `--terminal` | `#000000` | Ventana de terminal |
| `--text` | `#e0e0e0` | Texto base |
| `--text-dim` | `#9ca3af` | Texto secundario |
| `--accent` | `#22c55e` | Verde terminal: prompt, bordes, headers |
| `--accent-soft` | `rgba(34,197,94,0.35)` | Bordes suaves, chips |
| `--card` | `#0a0f0a` | Cards dentro de la terminal |
| `--mac-red` | `#ff5f56` | Semáforo macOS |
| `--mac-yellow` | `#ffbd2e` | Semáforo macOS |
| `--mac-green` | `#27c93f` | Semáforo macOS |
| `--brand` | `#6C63FF` | Violeta de marca personal: solo favicon/OG |

## Tipografía

- Todo **monospace**: `ui-monospace, "Cascadia Code", "JetBrains Mono", Menlo, Consolas, monospace`.
- Escala: prompt 14px · cuerpo 14–15px · headers de sección 16–18px en acento · título ASCII ocasional.
- Sin justificar; tracking normal; line-height 1.6 en prosa.

## Layout

- **Desktop:** sidebar ~30% (foto con marco, nombre, rol, cita personal, detalle vertical decorativo, grid sutil de fondo) + ventana de terminal (nav de comandos, salida con scroll, input con prompt).
- **Mobile:** terminal primero; identidad compacta (avatar + nombre) arriba; nav scrollable horizontal; touch targets ≥44px.
- **Chrome:** barra con semáforos macOS + botones de comando.

## Componentes

- **Prompt:** `luis@dev:~$` — usuario en azul (`#60a5fa`), resto en verde.
- **Nav buttons:** borde 1px acento, radio 8px, hover con glow sutil, texto lowercase monospace.
- **Cards:** fondo `--card`, borde acento tenue, radio 10px — proyectos, skills, contacto.
- **Chips:** píldoras con borde acento — stacks.
- **Timeline:** círculos de estado (lleno = puesto actual), duraciones, bullets.
- **Status footer:** `● Online` + estado ("abierto a oportunidades desde feb 2027").

## Movimiento

- Implementado con **Motion for React**: typewriter de bienvenida, expansión de skills, hover de cards y feedback de copia. La salida del terminal y el cambio de sección son **instantáneos**, para que se sientan como un shell y no como una transición de página.
- Solo `transform`/`opacity` (el typewriter anima `width` una vez); 150–400 ms; `useReducedMotion` + `prefers-reduced-motion` → instantáneo.
- Efectos opcionales (scanline/matrix): sutiles y apagables.

## Identidad propia (diferencias con la referencia)

- Verde terminal clásico como acento (canónico del género); violeta `#6C63FF` de marca solo en favicon/OG.
- Foto con marco de terminal en vez del lanyard 3D (evaluar lanyard como fase 2).
- Comandos propios: `whoami`, `neofetch` con su stack real, easter eggs personales.
- **Cita personal del sidebar: TODO(Luis)** — definir la frase propia que va rotada en vertical.
