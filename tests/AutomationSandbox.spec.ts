import { test, Browser, Page, expect } from '@playwright/test';
import { SandboxPage } from '../pages/SandboxPage';
import { Environment } from './Utils/environment';

const envConfig = Environment.getConfig();
//configurado para que corra en ambiente DEV

test.describe('Navegación en Free Range Testers Sandbox 🤖', () => {
    test('Validar ingreso al sitio de prueba', async ({ page }) => {
        await test.step('Estando yo en la web principal', async () => {
            await page.goto(envConfig.frtBaseURL);
            await expect(page).toHaveTitle('Automation Sandbox');
            await page.getByRole('textbox', { name: 'Un aburrido texto' }).fill('Mi texto de prueba');
            await page.getByRole('button', { name: 'Día de la semana' }).click();
        });
    });
});

// validar checkbox - seleccionar y deseleccionar un checkbox

test.only('Puedo seleccionar y deseleccionar un checkbox en el @Sandbox', async ({ page }) => {

    await test.step('Dado que navego al Sandbox de Automation de Free Range Testers', async () => {
        await page.goto(envConfig.frtBaseURL);
    })
    await test.step('Puedo seleccionar el checkbox para Pasta', async () => {
        const sandbox = new SandboxPage(page);
        //await page.getByLabel('Pasta 🍝').check();
        await sandbox.checkPasta();

        //mejor utilizar dentro de este test el método que creamos en la clase para validar que el checkbox está seleccionado, pero lo dejo así para mostrar un ejemplo de cómo se podría hacer con expect directamente en el test sin necesidad de crear un método específico para eso.
        await expect(sandbox.pastaCheckbox, 'El checkbox no estaba seleccionado').toBeChecked();

    })

    await test.step('Puedo deseleccionar el checkbox Pasta', async () => {
        await page.getByLabel('Pasta 🍝').uncheck();

        await expect(page.getByLabel('Pasta 🍝'), 'El checkbox no estaba seleccionado').not.toBeChecked();
    })

    console.log('Ambiente:', process.env.ENVIRONMENT);
    console.log('URL:', envConfig.frtBaseURL);

})

// validar id dinamico - que aparece luego de 3 segundos de hacer click en un botón

test('Click en Botón ID Dinámico', async ({ page }) => {
    await test.step('Dado que navego al Sandbox de Automation de Free Range Testers', async () => {
        await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
    })

    await test.step('Puedo hacer click en el botón con ID dinámico', async () => {
        const botonIDDinamico = page.getByRole('button', { name: 'Hacé click para generar un ID dinámico y mostrar el elemento oculto' });
        await botonIDDinamico.click({ force: true });
        await expect(page.getByText('OMG, aparezco después de 3 segundos de haber hecho click en el botón 👻.')).toBeVisible();
    })

})

/* formateo en visual Shift + Alt + F */

// validar texto de un campo y ingresar texto en el mismo

test('Lleno un campo de texto en Automation @Sandbox', async ({ page }) => {
    await test.step('Dado que navego al Sandbox de Automation de Free Range Testers', async () => {
        await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
    })
    await test.step('Puedo ingresar texto en el campo Un Aburrido Texto', async () => {
        const textoAEscribir = 'Mi texto de prueba';
        await expect(page.getByPlaceholder('Ingresá texto'), 'El campo de texto no admite edición').toBeEditable();
        await page.getByPlaceholder('Ingresá texto').fill(textoAEscribir);
        await expect(page.getByPlaceholder('Ingresá texto'), 'El campo de texto no admite edición').toHaveValue(textoAEscribir);

    })


})

///Validando los items de un dropdown: Recurso
test('Los items del dropdown son los esperados', async ({ page }) => {
    await test.step('Dado que navego al Sandbox de Automation de Free Range Testers', async () => {
        await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
    })
    await test.step('Valido que la lista del dropdown contiene los deportes esperados', async () => {
        const deportes = ['Fútbol', 'Tennis', 'Basketball', 'Running'];

        for (let opcion of deportes) {
            const element = await page.$(`select#formBasicSelect > option:is(:text("${opcion}"))`);
            if (element) {
                console.log(`La opción '${opcion}' está presente.`);
            } else {
                throw new Error(`La opción '${opcion}' no está presente.`)
            }
        }

    })


})

/// tabla estatica

test('Valido la columna Nombres de la tabla estática', async ({ page }) => {
    await test.step('Dado que navego al Sandbox de Automation de Free Range Testers', async () => {
        await page.goto(envConfig.frtBaseURL);
    })

    await test.step('Puedo validar los elementos para la columna Nombre de la tabla estática', async () => {
        const valoresColumnaNombres = await page.$$eval('h2:has-text("Tabla estática") + table tbody tr td:nth-child(2)', elements => elements.map(element => element.textContent));
        const nombresEsperados = ['Messi', 'Ronaldo', 'Mbappe'];
        //Saca una screen y la adjunta aunque el caso pase.
        await test.info().attach('screenshot', {
            body: await page.screenshot(),
            contentType: 'image/png',
        })
        expect(valoresColumnaNombres).toEqual(nombresEsperados);
    })

})

// tabla dinamica

test('Valido que todos los valores cambian en la tabla dinámica luego de un reload', async ({ page }) => {
    await test.step('Dado que navego al Sandbox de Automation de Free Range Testers', async () => {
        await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
    })

    await test.step('Valido que los valores cambiaron al hacer un reload a la web', async () => {
        //Creamos un arreglo con todos los valores de la tabla dinámica
        const valoresTablaDinamica = await page.$$eval('h2:has-text("Tabla dinámica") + table tbody tr td', elements => elements.map(element => element.textContent));
        console.log(valoresTablaDinamica);

        //Hacemos una recarga para que cambien los valores
        await page.reload();

        //Creamos un segundo arreglo con los valores luego de la recarga
        const valoresPostReload = await page.$$eval('h2:has-text("Tabla dinámica") + table tbody tr td', elements => elements.map(element => element.textContent));
        console.log(valoresPostReload);

        //Validamos que todos los valores cambiaron para cada celda.
        expect(valoresTablaDinamica).not.toEqual(valoresPostReload);

    })


})

// Soft assertions - Validar que un elemento no existe en la página sin que el test falle

test('Ejemplo de Soft Assertions', async ({ page }) => {
    await test.step('Dado que navego al Sandbox de Automation de Free Range Testers', async () => {
        await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
    })
    await test.step('Valido que todos los elementos de los checkboxes son los correctos', async () => {
        await expect.soft(page.getByText('Pizza 🍕'), 'No se encontró el elemento Pizza 🍕').toBeVisible();
        await expect.soft(page.getByText('Hamburguesa 🍔'), 'No se encontró el elemento Hamburguesa 🍔').toBeVisible();
        await expect.soft(page.getByText('Pastwa 🍝'), 'No se encontró el elemento Pasta 🍝').toBeVisible();
        await expect.soft(page.getByText('Helado 🍧'), 'No se encontró el elemento Helado 🍧').toBeVisible();
        await expect.soft(page.getByText('Torta 🍰'), 'No se encontró el elemento Torta 🍰').toBeVisible();
    })

})

//pop up

test('Validando dentro de un popup', async ({ page }) => {
    await test.step('Dado que navego al sandbox', async () => {
        await page.goto('https://thefreerangetester.github.io/sandbox-automation-testing/');
    })

    await test.step('Cuando hago click en el botón popup', async () => {
        await page.getByRole('button', { name: 'Mostrar popup' }).click();
    })

    await test.step('Puedo validar un elemento dentro del popup', async () => {
        await expect(page.getByText('¿Viste? ¡Apareció un Pop-up!')).toHaveText('¿Viste? ¡Apareció un Pop-up!');
        await page.getByRole('button', { name: 'Cerrar' }).click();

    })


})