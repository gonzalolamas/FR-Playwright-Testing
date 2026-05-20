# FR-Playwright-Testing 🎭

Repositorio de aprendizaje y práctica de automatización de pruebas usando **Playwright** y **TypeScript**.

---

## ¿Qué hay en este repositorio?

### 🖥️ Pruebas UI
Pruebas de interfaz de usuario sobre el sitio [Automation Sandbox de Free Range Testers](https://thefreerangetester.github.io/sandbox-automation-testing/). Se validan elementos clave de la UI utilizando buenas prácticas de automatización:
-   Manejo de botones, checkboxes, campos de texto y navegación general.
-   Interacción y validación de selectores/dropdowns (elementos select y menús desplegables).
-   Implementación avanzada de localizadores estructurados para evitar tests frágiles (flaky tests).

### 🔌 Pruebas API
Pruebas sobre la API REST de GitHub, usando el endpoint `https://api.github.com`. Se cubren operaciones como:
- Crear issues en un repositorio
- Obtener listado de issues
- Crear y eliminar repositorios

### 🔄 Pruebas End to End
Flujos completos que combinan acciones de API y UI, como crear un issue vía API y luego verificar que aparece correctamente en la interfaz de GitHub.

---

## Stack

- [Playwright](https://playwright.dev/) — framework de automatización
- [TypeScript](https://www.typescriptlang.org/) — lenguaje tipado sobre JavaScript
- [Node.js](https://nodejs.org/) — entorno de ejecución

---

## Estructura del proyecto

```
FR-Playwright-Testing/
├── pages/              # Page Object Models
├── tests/
│   ├── UITests/
│   └── APITests/       # Tests de API (GitHub)
├── .env                # Variables de entorno (no versionado)
├── playwright.config.ts
└── tsconfig.json
```

---

## 🛠️ Prácticas de Arquitectura y Automatización Aplicadas

*   **Page Object Model (POM):** El proyecto está estructurado bajo el patrón de diseño POM. Toda la lógica de interacción con las páginas y la definición de los selectores se encuentra centralizada en la carpeta `pages/`, manteniendo los archivos de prueba (`tests/`) limpios, legibles y fáciles de mantener.
*   **Selectores Avanzados y Botones:** interactuando con elementos complejos de la UI, incluyendo la manipulación de botones dinámicos y la selección de opciones en menús desplegables (selectores/dropdowns).
---
## Variables de entorno

El proyecto usa un archivo `.env` (no incluido en el repo) con:

```
API_TOKEN=ghp_tuTokenDeGitHub
ENVIRONMENT=DEV
```

---

## Ambientes configurados

| Ambiente | Uso |
|----------|-----|
| DEV | Desarrollo local |
| TEST | Pruebas |

---

## Correr los tests

```powershell
# Todos los tests
npx playwright test

# Solo tests de API
npx playwright test --project="API Tests"

# Ver reporte
npx playwright show-report
```
