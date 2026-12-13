import {test, expect} from "@playwright/test"

test("rahul sheety test url", async ({page}) => {
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator('//input[@id="userEmail"]').waitFor();
    await page.locator('//input[@id="userEmail"]').fill("sravankannagaddam@gmail.com");
    await page.locator('//input[@id="userPassword"]').waitFor();
    await page.locator('//input[@id="userPassword"]').fill("Anjan@9908");
    await page.locator('//input[@id="login"]').waitFor();
    await page.locator('//input[@id="login"]').click();
    const titleCard = page.locator(".card-body b");
    await titleCard.first().waitFor();
    const allTitleCard = await titleCard.allTextContents();
    console.log(allTitleCard);

})