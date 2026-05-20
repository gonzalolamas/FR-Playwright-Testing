import { expect, type Locator, type Page } from '@playwright/test';
 
export class SandboxPage {
    readonly page: Page;
    readonly pastaCheckbox: Locator;
 
    constructor(page: Page) {
        this.page = page;
        this.pastaCheckbox = page.getByLabel('Pasta 🍝');
    }
 
    async checkPasta() {
        await this.pastaCheckbox.check();
    }
 
    // esto de expect se puede hacer dentro del test, no es necesario crear un método para eso, pero lo dejo como ejemplo de cómo se podría hacer
    //async verifyPastaChecked() {
    //    expect(this.pastaCheckbox).toBeChecked;
    //}
}