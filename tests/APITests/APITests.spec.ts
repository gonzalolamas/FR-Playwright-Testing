/*import { test, expect } from '@playwright/test';
 
const REPO = 'REPOLOCO';
const USER = 'gonzalolamas';

 
test('Puedo crear un bug en el repo', async ({ request }) => {
   const newIssue = await request.post(`/repos/${USER}/${REPO}/issues?state=all`, {
       data: {
           title: '[Bug] No funciona nada',
           body: 'Prueba de bug reportado desde Playwright',
       }
   });
   expect(newIssue.status()).toBe(201);
 
   const issues = await request.get(`/repos/${USER}/${REPO}/issues?state=all`);
   expect(issues.status()).toBe(200);
   expect(await issues.json()).toContainEqual(expect.objectContaining({
       title: '[Bug] No funciona nada',
       body: 'Prueba de bug reportado desde Playwright'
   }));
});
 
test('Puedo crear un feature request', async ({ request }) => {
   const newIssue = await request.post(`/repos/${USER}/${REPO}/issues?state=all`, {
       data: {
           title: '[Feature] Quiero que haga helados',
           body: 'Estaría buenísimo que el repo haga helados 🍦',
       }
   });
   expect(newIssue.ok()).toBeTruthy();
 
   const issues = await request.get(`/repos/${USER}/${REPO}/issues?state=all`);
   expect(issues.ok()).toBeTruthy();
   expect(await issues.json()).toContainEqual(expect.objectContaining({
       title: '[Feature] Quiero que haga helados',
       body: 'Estaría buenísimo que el repo haga helados 🍦'
   }));
});*/

// Este test verifica que el último issue creado es el primero en la lista de issues del repositorio.
import { test, expect, APIRequestContext } from '@playwright/test';

const REPO = 'REPOLOCO';
const USER = 'gonzalolamas';

// El contexto de la solicitud es reutilizado por todas las pruebas en el archivo.
let apiContext: APIRequestContext;

test.beforeAll(async ({ playwright }) => {
    apiContext = await playwright.request.newContext({
        // Todos los requests que enviamos van a este endpoint.
        baseURL: 'https://api.github.com',
        extraHTTPHeaders: {
            // Configuramos este Header como nos dicen en la docu de GitHub.
            'Accept': 'application/vnd.github.v3+json',
            // Agregamos el token de autorización a todos los requests.
            // Acá ponemos el token que generamos en GitHub.
            'Authorization': `token ${process.env.API_TOKEN}`,
        },
    });
});

test.afterAll(async ({ }) => {
    // Nos deshacemos de todas las respuestas al final.
    await apiContext.dispose();
});

//state-all es para los gets.

test('El último issue creado es el primero en la lista', async ({ page }) => {
        // Primero creamos un nuevo issue usando el API.
    await page.goto(`https://github.com/${USER}/${REPO}/issues/7`);
    const firstIssue = page.getByRole('link', { name: '[Feature] Que el framework me planche la ropa' });
    await expect(firstIssue).toBeVisible();
});

