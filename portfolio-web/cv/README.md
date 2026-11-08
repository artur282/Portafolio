# CV público — fuente y generación

`cv-es.html` es la fuente de la **versión pública** del CV en español que se sirve en
`/cv/Luis_Cruz_CV_ES.pdf`.

## Qué incluye y qué no

Incluye perfil, experiencia, formación, proyectos, habilidades e idiomas.

**No incluye** cédula, fecha de nacimiento, estado civil, nacionalidad, dirección,
teléfono ni los anexos académicos. Esos datos están en el CV privado del dueño y no se
publican en el sitio. Los soportes se comparten solo si un empleador los pide.

## Regenerar el PDF

Desde `portfolio-web/`:

```bash
node -e "
const { chromium } = require('/usr/lib/node_modules/playwright');
(async()=>{
  const browser = await chromium.launch({headless:true});
  const page = await browser.newPage();
  await page.goto('file://' + process.cwd() + '/cv/cv-es.html', {waitUntil:'networkidle'});
  await page.pdf({path:'public/cv/Luis_Cruz_CV_ES.pdf', format:'A4', printBackground:true, preferCSSPageSize:true});
  await browser.close();
})();
"
```

Requiere Playwright/Chromium disponibles en la máquina. El PDF resultante se versiona en
`public/cv/`.

## Traducciones

Las versiones EN y DE están pendientes. Cuando existan, crear `cv-en.html` / `cv-de.html`
con el mismo diseño, generar `public/cv/Luis_Cruz_CV_EN.pdf` / `..._DE.pdf` y actualizar
`CV_FILES` en `content/shared.ts`.
