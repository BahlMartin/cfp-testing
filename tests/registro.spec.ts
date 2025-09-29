import { test, expect } from '@playwright/test';

import { faker } from "@faker-js/faker";

test('carga de datos', async ({ page }) => {

    await page.goto("https://testaplicacionesregistro.onrender.com/register.html");

    const nombre = faker.person.firstName()
    const apellido = faker.person.lastName();
    const edad = faker.number.int({min:1, max:80}).toString();
    const email = faker.internet.email();
    const country = "Argentina";
    const imagePath = "imagenes/descarga.jpeg";
    const workDays = ["Lunes", "Miercoles"];
    const sex = "M";

    await page.locator("input#name").fill(nombre);
    await page.locator("input#last-name").fill(apellido);
    await page.locator("input#age").fill(edad);
    await page.locator("select#country").selectOption(country);
    /*
    if (sex === "M") {
        await page.locator("input#sex-m").click();
    }else{
        await page.locator("input#sex-f").click();
    }*/
    await page.locator(`input#sex-${sex.toLowerCase()}`).click();
    await page.locator("input#email").fill(email);
    for (let workDay of workDays) { 
        switch (workDay) {
            case "Lunes":
                await page.locator("input#monday").click();
                break;
            case "Martes":
                await page.locator("input#tuesday").click();
                break;
            case "Miercoles":
                await page.locator("input#wednesday").click();
                break;
            case "Jueves":
                await page.locator("input#thursday").click();
                break;
            case "Viernes":
                await page.locator("input#friday").click();
        }
        /* Alternativa con if
        if (workDay === "Lunes") {
            await page.locator("input#monday").click();
        } 
        if (workDay === "Martes") {
            await page.locator("input#tuesday").click();
        }
        if (workDay === "Miercoles") {
            await page.locator("input#wednesday").click();
        }
        if (workDay === "Jueves") {
            await page.locator("input#thursday").click();
        }
        if (workDay === "Viernes") {
            await page.locator("input#friday").click();
        }
        */
    }
    await page.locator("input#picture").setInputFiles(imagePath);
    await page.screenshot( {path: 'Evidencia/cargainicial.png' });

    let [summarypage, clickresult] =  await Promise.all ([
            page.waitForEvent("popup"),
            page.locator("button#save-btn").click()
    ]);
    
    await summarypage.waitForLoadState();

    await summarypage.screenshot( {path: 'Evidencia/resumen.png' });

    await expect(summarypage).toHaveTitle("Summary");
    
    const [summaryname, summarylastname, summarycountry,summaryage, summarysex, summaryemail, summaryworkdays] = await Promise.all([
        summarypage.locator("//div[@id='summary-details']//p//strong[contains(text(), 'Nombre')]/ancestor::p").textContent(),
        summarypage.locator("//strong[contains(text(), 'Apellido')]/ancestor::p").textContent(),
        summarypage.locator("//strong[contains(text(), 'País')]/ancestor::p").textContent(),
        summarypage.locator("//strong[contains(text(), 'Edad')]/ancestor::p").textContent(),
        summarypage.locator("//strong[contains(text(), 'Sexo')]/ancestor::p").textContent(),
        summarypage.locator("//strong[contains(text(), 'Correo electrónico')]/ancestor::p").textContent(),
        summarypage.locator("//strong[contains(text(), 'Días en los que trabaja')]/ancestor::p").textContent()
    ]);
    expect (summaryname).toContain(nombre);
    expect (summarylastname).toContain(apellido);
    expect (summaryage).toContain(edad);
    expect (summarycountry).toContain(country);
    expect (summarysex).toContain(sex);
    expect (summaryemail).toContain(email);
    expect (summaryworkdays).toContain(workDays.join(", "));

});

test('imagen', async ({ page }) => {
    await page.goto("https://testaplicacionesregistro.onrender.com/register.html");

    const nombre = faker.person.firstName();
    const apellido = faker.person.lastName();
    const edad = faker.number.int({min:1, max:80}).toString();
    const email = faker.internet.email();
    const country = "Argentina";
    const imagePath = "imagenes/descarga.jpeg";
    const workDays = ["Lunes", "Miercoles"];
    const sex = "M";

    await page.locator("input#name").fill(nombre);
    await page.locator("input#last-name").fill(apellido);
    await page.locator("input#age").fill(edad);
    await page.locator("select#country").selectOption(country);
    await page.locator(`input#sex-${sex.toLowerCase()}`).click();
    await page.locator("input#email").fill(email);
    for (let workDay of workDays) { 
        switch (workDay) {
            case "Lunes":
                await page.locator("input#monday").click();
                break;
            case "Martes":
                await page.locator("input#tuesday").click();
                break;
            case "Miercoles":
                await page.locator("input#wednesday").click();
                break;
            case "Jueves":
                await page.locator("input#thursday").click();
                break;
            case "Viernes":
                await page.locator("input#friday").click();
        }
    }
    await page.locator("input#picture").setInputFiles(imagePath);
    

    let [summarypage, clickresult] =  await Promise.all ([
            page.waitForEvent("popup"),
            page.locator("button#save-btn").click()
    ]);
    
    await summarypage.waitForLoadState();
    let imageSrc = await summarypage
                        .locator("//strong[contains(text(), 'Foto perfil')]/following-sibling::img")
                        .getAttribute("src");
    expect(imageSrc).toContain("data:image/jpeg");
    

});
// armar un json dni, nombre  y ir a cuitonline.com

test('Register-Guia3-Ej2', async ({ page }) => {
    /* 
        Se ingresa un valor inesperado en edad, por ejemplo 1000
    */
    await page.goto("https://testaplicacionesregistro.onrender.com/register.html");

    const nombre = faker.person.firstName();
    const apellido = faker.person.lastName();
    const edad = "1000";
    const email = faker.internet.email();
    const country = "Argentina";
    const imagePath = "imagenes/descarga.jpeg";
    const workDays = ["Lunes", "Miercoles"];
    const sex = "M";

    await page.locator("input#name").fill(nombre);
    await page.locator("input#last-name").fill(apellido);
    await page.locator("input#age").fill(edad);
    await page.locator("select#country").selectOption(country);
    await page.locator(`input#sex-${sex.toLowerCase()}`).click();
    await page.locator("input#email").fill(email);
    for (let workDay of workDays) { 
        switch (workDay) {
            case "Lunes":
                await page.locator("input#monday").click();
                break;
            case "Martes":
                await page.locator("input#tuesday").click();
                break;
            case "Miercoles":
                await page.locator("input#wednesday").click();
                break;
            case "Jueves":
                await page.locator("input#thursday").click();
                break;
            case "Viernes":
                await page.locator("input#friday").click();
        }
    }
    await page.locator("input#picture").setInputFiles(imagePath);
    
    let summarypage;

    try{
         [summarypage] =  await Promise.all ([
            page.waitForEvent("popup",{timeout: 1500}),
            page.locator("button#save-btn").click()
        ]);
    }catch(e){
        summarypage = undefined;
    }

    //await expect(page.locator("div[role='alert']")).toBeVisible();
    expect(summarypage).toBeUndefined();
    
});
