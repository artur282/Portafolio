# Estándares — cómo debe verse y medirse este proyecto

> Aplica a NexusBoard, Cortex y la web personal. **No son sugerencias: son la Definición de Hecho.**
> Fundamentado en la investigación de portafolios que sí consiguen entrevistas (ver `datos/investigacion-portafolios-2026.md`).

---

## 1. CI desde el primer commit

El dueño tiene **0 workflows en 14 repos** mientras su perfil promete "CI/CD con GitHub Actions". Es la señal más barata y la más visible.

- `.github/workflows/ci.yml` desde el primer commit, con **servicios reales** (Postgres con pgvector, Redis) — no mocks.
- Badge verde visible en el README.
- **Python:** lint (ruff) + typecheck (mypy) + pytest con cobertura.
- **Rust:** `cargo fmt --check` + `cargo clippy -D warnings` + `cargo test` + `cargo deny check`.
- **Frontend:** build + Playwright E2E contra el compose.

## 2. Estructura del README (plantilla fija, sin excepciones)

```markdown
# Nombre — pitch en una línea

![CI](badge) ![License](badge) ![Lenguaje](badge)

> Una frase: qué es y para quién.

## El problema
Qué resuelve y por qué existe. 2-3 frases.

## Demo
![gif 10-15 s]
`docker compose up` → http://localhost:XXXX (datos demo ya cargados)

## Arquitectura
Diagrama (ASCII o imagen) + 3 frases explicando por qué esta arquitectura y no otra.

## Decisiones clave
| Decisión | Alternativa descartada | Por qué |
|---|---|---|

## Resultados medidos
| Métrica | Valor | Cómo se mide |
|---|---|---|

## Stack
Lista concreta con versiones. Sin barras de porcentaje.

## Cómo ejecutarlo
Un comando. Requisitos. Variables de entorno.

## Ruta de revisión sugerida
1. `docker compose up` → mira X
2. Abre `ruta/al/archivo/critico` → aquí está la decisión difícil
3. `make test` → N tests, cobertura X%
4. `docs/decisions/` → los ADRs

## Limitaciones
Qué NO hace, qué haría con más tiempo, qué queda en el roadmap.
Esta sección genera confianza; su ausencia genera sospecha.

## Licencia
```

## 3. ADRs en `docs/decisions/`

Formato `NNNN-titulo.md`: **Contexto · Decisión · Alternativas consideradas · Consecuencias.**
**Mínimo 4 por proyecto.** Los candidatos por proyecto están listados en su `docs/PLAN.md`.

## 4. Métricas publicadas

Regla dura: **si no está medido, no se publica.** Nunca inventar cifras.

| Proyecto | Obligatorias |
|---|---|
| NexusBoard | p95 de `/search` y `/assistant/ask` · **recall@5** de la búsqueda sobre fixture · tiempo de ingesta por documento · coste por consulta · cobertura de tests |
| Cortex | p50/p95 de latencia del bus · mensajes/segundo (Criterion) · throughput de pipelines concurrentes vs baseline Python · memoria bajo carga · cobertura |
| Web | Lighthouse ≥95 en las 4 categorías |

## 5. Documentación de aprendizaje (en español) ⭐

Como la implementación la hacen agentes, esta documentación es **lo que permite al dueño entender y defender el sistema**.

**Obligatorio por cada épica:** `docs/learning/<NN>-<nombre-epica>.md` con:

1. **Qué se construyó** (3 frases, para quien no ha visto el código)
2. **Cómo funciona** (explicación accesible, con nombres reales de archivos y funciones)
3. **Por qué así y no de otra forma** (trade-offs concretos)
4. **Las 5 preguntas que haría un entrevistador** — tabla: pregunta | respuesta de 30 s | dónde está en el código
5. **Cómo verificarlo tú mismo** — comandos exactos y resultado esperado
6. **Conceptos que necesitas entender** — 3-6 conceptos, una frase cada uno, con enlace a documentación oficial
7. **Qué NO cubre esta épica**

**Obligatorio al cerrar el proyecto:**
- `docs/learning/00-mapa-del-repo.md` — cómo leer el repositorio en 30 minutos: qué hace cada carpeta, los 5 archivos más importantes, el recorrido de una petición típica, dónde están los tests, qué se puede ignorar.
- `docs/learning/99-preparacion-entrevista.md` — pitch de 60 s · 10 preguntas probables con respuestas · 3 números para memorizar · las 2 partes del código que debe saber dibujar · preguntas que él debe hacer sobre el stack de la empresa.

**Regla:** una épica sin su documento de aprendizaje no está terminada.

## 6. Demo y materiales

- `docker compose up` levanta todo **con datos precargados** — nunca pantallas vacías.
- **Vídeo de 45-90 s** (no más): pantalla + rótulos, sin narración larga.
- **GIF de 10-15 s** embebido en el README.

## 7. i18n ES/EN/DE

- react-i18next con los tres locales completos; selector persistido.
- **Test de paridad**: falla si una clave falta en cualquiera de los tres idiomas.
- Alemán con registro formal (`Sie`) — es el mercado objetivo de 2028.

## 8. Higiene de repositorio

- `.gitignore` correcto: nunca `.env`, `.venv/`, `*.db`, `__pycache__/`, binarios.
- **Cero secretos en el historial.** Si ya ocurrió: `git filter-repo` + rotar las claves.
- `LICENSE` presente. Rama única `main`. **Topics** configurados (hoy: 0 de 14 repos los tienen).

## 9. Distribución

- Un post técnico por proyecto en dev.to/Hashnode, enlazado desde el README y la web (ver `docs/BLOG.md` si existe, o el plan maestro).
- Publicar en comunidades: r/rust, r/FastAPI, Show HN.
- *Ask HN: Who wants to be hired?* con el formato: stack + sistema + métricas + enlaces.

## 10. Anti-patrones prohibidos

- ❌ CRUD simple como demostración de habilidad (la IA lo genera en 90 segundos)
- ❌ Barras de skills con porcentajes · listas de 25 tecnologías sin contexto
- ❌ Vídeos largos o narrados
- ❌ README sin números, sin diagrama o sin limitaciones
- ❌ Enlaces placeholder o promesas de cosas que no existen
- ❌ Secretos, entornos virtuales o bases de datos commiteados
