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

Los resultados de Allure se generan en `allure-results/`. Para generar y abrir un reporte visual de Allure se requiere tener instalado Allure Commandline.
