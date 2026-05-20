import { test, expect } from '@playwright/test';

/*test.describe('Navegación en www.freerangetesters.com', () => {

    const secciones = [
        { nombre: 'Cursos', url: '/cursos', tituloEsperado: 'Cursos' },
        { nombre: 'Recursos', url: '/recursos', tituloEsperado: 'Recursos' },
        { nombre: 'Blog', url: '/blog', tituloEsperado: 'Free Range Testers' },
        // Aquí puedes agregar los del footer de la imagen anterior:
        { nombre: 'FAQ', url: '/faq', tituloEsperado: 'Preguntas Frecuentes' }
    ];

    for (const seccion of secciones) {
        test(`Validar redirección a la sección "${seccion.nombre}"`, async ({ page }) => {
            
            await test.step(`Estando yo en la web principal`, async () => {
                // AGREGADO: await
                await page.goto('https://www.freerangetesters.com');
                await expect(page).toHaveTitle('Free Range Testers');
            });

            await test.step(`Cuando hago click en "${seccion.nombre}"`, async () => {
                // AGREGADO: await y removido el ID estricto para que sea más flexible
                await page.getByRole('link', { name: seccion.nombre, exact: true }).click();
                await page.waitForURL(`**${seccion.url}`);
            });

            await test.step(`Soy redirigido a la sección de título "${seccion.tituloEsperado}"`, async () => {
                await expect(page).toHaveTitle(seccion.tituloEsperado);
            });
        });
    }
});*/

test.describe('Navegación en Free Range Testers Sandbox 🤖', () => {
    test('Validar ingreso al sitio de prueba', async ({ page }) => {
        await test.step('Estando yo en la web principal', async () => {
            await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
              await expect(page).toHaveTitle('Automation Sandbox');
            await page.getByRole('textbox', { name: 'Un aburrido texto' }).fill('Mi texto de prueba');
            await page.getByRole('button', { name: 'Día de la semana' }).click();
        });
    });
});