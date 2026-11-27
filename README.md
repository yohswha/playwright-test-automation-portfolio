# Playwright Test Automation Portfolio

Portafolio de pruebas end-to-end con Playwright y TypeScript. Incluye escenarios para WebDriverUniversity AI Playground y Stackshop, con ejecucion configurada en Chromium y Firefox y resultados de pruebas mediante Allure.

## Requisitos

- Node.js LTS y npm
- Git (opcional, para clonar el repositorio)

## Dependencias

Las dependencias de desarrollo se encuentran declaradas en `package.json`:

| Paquete | Uso |
| --- | --- |
| `@playwright/test` | Framework de pruebas y automatizacion de navegadores |
| `typescript` | Compilador y verificacion de tipos de TypeScript |
| `@types/node` | Tipos de Node.js para TypeScript |
| `allure-playwright` | Reportero de resultados de Playwright para Allure |
| `allure-commandline` | Generacion de reportes HTML de Allure |

## Instalacion

Clona el repositorio y entra en su carpeta:

```bash
git clone <URL_DEL_REPOSITORIO>
cd playwright-test-automation-portfolio
```

Instala las dependencias fijadas en `package-lock.json` y los navegadores configurados:

```bash
npm ci
npx playwright install chromium firefox
```

## Comandos basicos

Ejecutar todas las pruebas:

```bash
npx playwright test
```

Ejecutar las pruebas en un navegador especifico:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
```

Ejecutar un archivo de pruebas:

```bash
npx playwright test tests/example.spec.ts
```

Ver las pruebas detectadas:

```bash
npx playwright test --list
```

Abrir el modo interactivo o depurar las pruebas:

```bash
npx playwright test --ui
npx playwright test --debug
```

Generar y abrir el reporte de Allure localmente (requiere Java 17):

```bash
npx allure generate allure-results --clean --output allure-report
npx allure open allure-report
```

## GitHub Actions y GitHub Pages

El workflow `.github/workflows/playwright-pages.yml` ejecuta las pruebas en cada push a `main`, en pull requests hacia `main` y cuando se inicia manualmente desde GitHub Actions. Genera un reporte de Allure y lo conserva como artefacto durante 14 dias.

Al hacer push a `main`, tambien publica el reporte en GitHub Pages. Para habilitar la primera publicacion:

1. Sube el repositorio a GitHub y abre **Settings > Pages**.
2. En **Build and deployment**, selecciona **GitHub Actions** como fuente.
3. En **Settings > Actions > General**, permite los permisos requeridos para que los workflows escriban en Pages si el repositorio los tiene restringidos.
4. Ejecuta el workflow o haz push a `main`. El enlace publicado aparecera en **Deployments** o en **Settings > Pages**.

El reporte se publica solo desde `main`; los pull requests ejecutan las pruebas, pero no despliegan Pages.
