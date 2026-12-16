# CV público — fuente y generación

`cv-es.html`, `cv-en.html` y `cv-de.html` son las fuentes de las versiones públicas
del CV que se sirven en `/cv/Luis_Cruz_CV_ES.pdf`, `/cv/Luis_Cruz_CV_EN.pdf` y
`/cv/Luis_Cruz_CV_DE.pdf`.

## Qué incluye y qué no

Incluye perfil, experiencia, formación, proyectos, habilidades e idiomas.

**No incluye** cédula, fecha de nacimiento, estado civil, nacionalidad, dirección,
teléfono ni los anexos académicos. Esos datos están en el CV privado del dueño y no se
publican en el sitio. Los soportes se comparten solo si un empleador los pide.

## Regenerar los PDFs

Desde `portfolio-web/`:

```bash
NODE_PATH=/usr/lib/node_modules node - <<'NODE'
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const outputs = [
    ['es', 'Luis_Cruz_CV_ES.pdf'],
    ['en', 'Luis_Cruz_CV_EN.pdf'],
    ['de', 'Luis_Cruz_CV_DE.pdf'],
  ];
  for (const [lang, file] of outputs) {
    const page = await browser.newPage();
    await page.goto('file://' + process.cwd() + '/cv/cv-' + lang + '.html', {
      waitUntil: 'networkidle',
    });
    await page.pdf({
      path: 'public/cv/' + file,
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
    });
    await page.close();
  }
  await browser.close();
})();
NODE
```

Requiere Playwright/Chromium disponibles en la máquina. Los PDFs resultantes se
versionan en `public/cv/`.

## Idiomas

Las tres versiones comparten el mismo diseño y contenido profesional: español, inglés
y alemán. La experiencia de Siembra TV fue retirada de las tres fuentes.
