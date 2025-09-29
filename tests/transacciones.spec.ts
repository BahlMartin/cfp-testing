import { test, expect } from '@playwright/test';

import { faker } from "@faker-js/faker";

import datos from "./data/transacciones.json";

test ("transaccion ok al sistema", async ({ page }) => {
    test.setTimeout(120000); 
    // le agreo un tiempo de prueba de 2 min ya que en 30 segundos no le da el tiempo
    // a terminar el test, ya que predeterminado el test  dura 30 segundos

    await page.goto("https://testaplicaciones.onrender.com/");


    await page.locator("input[id='username']").fill("user");
    await page.locator("input[id='password']").fill("pass");

    await page.locator("button[type='submit']").click();

    expect(page.url()).toContain('transactions.html');

    for (let vuelta = 0 , pagina =1, contador=1; vuelta < 30; vuelta++) {
        await page.locator("//button[@class='btn btn-primary mb-3']").click();

        //await page.waitForTimeout(1000);

        let fecha_azar = faker.date.soon().toISOString().split('T')[0]

        let numero_azar = faker.number.int({ min: 1000, max: 5000 }).toString();

        let description_azar = faker.lorem.words();



        await page.locator("//input[@id='date']").fill(fecha_azar);
        // await page.locator("input#'date'").fill("2025-04-25");
        await page.locator("//input[@id='amount']").fill(numero_azar);
        // await page.locator("input#'amount'").fill("1000");
        await page.locator("//input[@id='description']").fill(description_azar);
        // await page.locator("input#'description'").fill("Pago de servicios");
        
        //await page.pause();
        //await page.waitForTimeout(1000);

        await page.locator("//button[@class='btn btn-primary']").click();
        // await page.locator("button[type="submit"]").click();
        if (vuelta < 5) {
            expect(page.locator(`//tbody[@id='transactions-list']//tr[${vuelta + 1}]//td[1]`)).toHaveText(fecha_azar);
            expect(page.locator(`//tbody[@id='transactions-list']//tr[${vuelta + 1}]//td[2]`)).toHaveText(numero_azar);
            expect(page.locator(`//tbody[@id='transactions-list']//tr[${vuelta + 1}]//td[3]`)).toHaveText(description_azar);
        } else if (vuelta ==  5 * pagina){
            pagina = pagina + 1;
            contador = 1;
            await page.locator(`//ul[@id='pagination']//li[@class='page-item ']//a[@data-page=${pagina}]`).click();
            expect(page.locator(`//tbody[@id='transactions-list']//tr[${contador}]//td[1]`)).toHaveText(fecha_azar);
            expect(page.locator(`//tbody[@id='transactions-list']//tr[${contador}]//td[2]`)).toHaveText(numero_azar);
            expect(page.locator(`//tbody[@id='transactions-list']//tr[${contador}]//td[3]`)).toHaveText(description_azar);
        } else{
            contador = contador + 1;
            expect(page.locator(`//tbody[@id='transactions-list']//tr[${contador}]//td[1]`)).toHaveText(fecha_azar);
            expect(page.locator(`//tbody[@id='transactions-list']//tr[${contador}]//td[2]`)).toHaveText(numero_azar);
            expect(page.locator(`//tbody[@id='transactions-list']//tr[${contador}]//td[3]`)).toHaveText(description_azar);
        }
    }
    await page.pause();
    
  
});

test ("transaccion json ok al sistema", async ({ page }) => {
    test.setTimeout(120000); 
    // le agreo un tiempo de prueba de 2 min ya que en 30 segundos no le da el tiempo
    // a terminar el test, ya que predeterminado el test  dura 30 segundos

    await page.goto("https://testaplicaciones.onrender.com/");


    await page.locator("input[id='username']").fill("user");
    await page.locator("input[id='password']").fill("pass");

    await page.locator("button[type='submit']").click();

    expect(page.url()).toContain('transactions.html');

    let pagina = 1;
    let contador = 0;
    for (let data of datos) {
        await page.locator("//button[@class='btn btn-primary mb-3']").click();

        await page.locator("//input[@id='date']").fill(data.fecha);
        // await page.locator("input#'date'").fill("2025-04-25");
        await page.locator("//input[@id='amount']").fill(data.monto);
        // await page.locator("input#'amount'").fill("1000");
        await page.locator("//input[@id='description']").fill(data.descripcion);
        // await page.locator("input#'description'").fill("Pago de servicios");
        
        //await page.pause();
        //await page.waitForTimeout(1000);

        await page.locator("//button[@class='btn btn-primary']").click();
        // await page.locator("button[type="submit"]").click();
        if (contador < 5) {
            contador = contador + 1;
            expect(page.locator(`//tbody[@id='transactions-list']//tr[${contador}]//td[1]`)).toHaveText(data.fecha);
            expect(page.locator(`//tbody[@id='transactions-list']//tr[${contador}]//td[2]`)).toHaveText(data.monto);
            expect(page.locator(`//tbody[@id='transactions-list']//tr[${contador}]//td[3]`)).toHaveText(data.descripcion);
            
        } else if (contador ==  5 * pagina){
            pagina = pagina + 1;
            contador = 1;
            await page.locator(`//ul[@id='pagination']//li[@class='page-item ']//a[@data-page=${pagina}]`).click();
            expect(page.locator(`//tbody[@id='transactions-list']//tr[${contador}]//td[1]`)).toHaveText(data.fecha);
            expect(page.locator(`//tbody[@id='transactions-list']//tr[${contador}]//td[2]`)).toHaveText(data.monto);
            expect(page.locator(`//tbody[@id='transactions-list']//tr[${contador}]//td[3]`)).toHaveText(data.descripcion);
        } 
    }
    await page.pause();
    
  
});

// 30 veces la prueba for (let vuelta = 0; vuelta < 30; vuelta+1) {}

//archivo json transacciones.json vector
test('guiaEj1', async ({ page }) => {
    test.setTimeout(90 * 1000);
    await page.goto("https://testaplicaciones.onrender.com/")

    await page.locator("input[id='username']").fill("user");
    await page.locator("input[id='password']").fill("pass");

    await page.locator("button[type='submit']").click();
    expect(page.url()).toContain('transactions.html');

    for (let nroTransaccion = 0; nroTransaccion < 30; nroTransaccion++){

        await page.locator("//button[contains(text(), 'Añadir transacción')]").click();
        let fechaAzar = faker.date.soon().toISOString().split("T")[0];
        let montoAzar = faker.number.int({min:1000, max: 5000}).toString();
        let descripcionAzar = faker.lorem.words();
        //Esperamos un segundo a que se cargue el formulario para la carga de transacciones
        await page.waitForTimeout(1000);
        await page.locator("input#date").fill(fechaAzar);
        await page.locator("input#amount").fill(montoAzar);
        await page.locator("input#description").fill(descripcionAzar); 
        await page.locator("button[type='submit']").click();
    }
    let cantidadPaginas = await page.locator("//li[contains(@class,'page-item')]").count();
     expect(cantidadPaginas).toEqual(6);
}); 

test('guiaEj2', async ({ page }) => {
    test.setTimeout(90 * 1000);
    await page.goto("https://testaplicaciones.onrender.com/")

    await page.locator("input[id='username']").fill("user");
    await page.locator("input[id='password']").fill("pass");

    await page.locator("button[type='submit']").click();
    expect(page.url()).toContain('transactions.html');

    for (let nroTransaccion = 0; nroTransaccion < 20; nroTransaccion++){

        await page.locator("//button[contains(text(), 'Añadir transacción')]").click();
        let fechaAzar = faker.date.soon().toISOString().split("T")[0];
        let montoAzar = faker.number.int({min:1000, max:5000}).toString();
        let descripcionAzar = faker.lorem.words();
        //Esperamos un segundo a que se cargue el formulario para la carga de transacciones
        await page.waitForTimeout(1000);
        await page.locator("input#date").fill(fechaAzar);
        await page.locator("input#amount").fill(montoAzar);
        await page.locator("input#description").fill(descripcionAzar);
        await page.locator("button[type='submit']").click();
        }
    

    let cantidadPaginas = await page.locator("//ul[@id='pagination']//li").count();
    
    let cantidadTransaccionesAcumuladas = 0
    for (let paginaActual = 1; paginaActual <= cantidadPaginas; paginaActual++) {
        await page.locator(`//ul[@id='pagination']//li//a[contains(@data-page, '${paginaActual}')]`).click();
        await page.waitForTimeout(1000);

        let cantidadTransaccionesPagina = await page.locator("//tbody[@id='transactions-list']//tr").count();
        cantidadTransaccionesAcumuladas += cantidadTransaccionesPagina;
    }
    expect (cantidadTransaccionesAcumuladas).toEqual(20);
}); 

test('guiaEj3', async ({ page }) => {
    test.setTimeout(90 * 1000);
    await page.goto("https://testaplicaciones.onrender.com/")

    await page.locator("input[id='username']").fill("user");
    await page.locator("input[id='password']").fill("pass");

    await page.locator("button[type='submit']").click();
    expect(page.url()).toContain('transactions.html');

    for (let nroTransaccion = 0; nroTransaccion < 6; nroTransaccion++){

        await page.locator("//button[contains(text(), 'Añadir transacción')]").click();
        let fechaAzar = faker.date.soon().toISOString().split("T")[0];
        let montoAzar = faker.number.int({min:1000, max:5000}).toString();
        let descripcionAzar = faker.lorem.words();
        //Esperamos un segundo a que se cargue el formulario para la carga de transacciones
        await page.waitForTimeout(1000);
        await page.locator("input#date").fill(fechaAzar);
        await page.locator("input#amount").fill(montoAzar);
        await page.locator("input#description").fill(descripcionAzar);
        await page.locator("button[type='submit']").click();
    }
    
    let cantidadPaginas = await page.locator("//ul[@id='pagination']//li").count();

    expect(cantidadPaginas).toEqual(2);

    await page.locator(`//ul[@id='pagination']//li//a[contains(@data-page, '2')]`).click();

    await page.locator(`//tbody[@id='transactions-list']//tr//button[contains(text(), 'Borrar')]`).click();

    let paginas= await page.locator("//ul[@id='pagination']//li").count();

    expect(paginas).toEqual(1);
    await page.locator(`//ul[@id='pagination']//li//a[contains(@data-page, '1')]`).click();

    let cantidadTransaccionesPagina = await page.locator("//tbody[@id='transactions-list']//tr").count();

    expect (cantidadTransaccionesPagina).toEqual(5);
});

test('guiaEj4', async ({ page }) => {
    test.setTimeout(90 * 1000);
    await page.goto("https://testaplicaciones.onrender.com/")

    await page.locator("input[id='username']").fill("user");
    await page.locator("input[id='password']").fill("pass");

    await page.locator("button[type='submit']").click();
    expect(page.url()).toContain('transactions.html');

    await page.locator("//button[contains(text(), 'Añadir transacción')]").click();
    
    let fechaAzar = faker.date.soon().toISOString().split("T")[0];
    //let montoAzar = faker.number.int({min:1000, max:5000}).toString();
    let descripcionAzar = faker.lorem.words();

    //Esperamos un segundo a que se cargue el formulario para la carga de transacciones
    await page.waitForTimeout(1000);
    await page.locator("input#date").fill(fechaAzar);
    //await page.locator("input#amount").fill(montoAzar);
    await page.locator("input#description").fill(descripcionAzar);
    await page.locator("button[type='submit']").click();

    await expect(page.locator("//h5[@id='transactionModalLabel']")).toHaveText("Añadir")

});


