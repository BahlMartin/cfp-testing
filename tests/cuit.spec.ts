import { test, expect } from '@playwright/test';

import { faker } from "@faker-js/faker";

import dni from "./data/cuit.json"


test('verificacion-datos', async ({ page }) => {
    test.setTimeout(120000); 
    
    for (let data of dni) {
        const dni = data.dni;
        const nomape = data.NomApe;
        const sexo = data.sexo;
        
        await page.goto(`https://www.cuitonline.com/search/${dni}`);
        await page.waitForTimeout(6000);
        //page.screenshot({ path: `Evidencia/dni-${dni}.png`});
        let currentNomApe = await page.locator("h2[class='denominacion']").textContent();
        let currentSexo = await page.locator("//i").textContent();

        expect(currentNomApe).toEqual(nomape.toLocaleUpperCase());
        expect(currentSexo).toContain(sexo);
    }
  
});