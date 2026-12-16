import {test, expect} from "@playwright/test";

test("Protractor Tutorial by QAClick Academy", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByRole("link", {name: "Shop"}).waitFor();
    await page.getByRole("link", {name: "Shop"}).click();
    const productName = "Samsung Note 8";
    const cardTitle = page.locator(".card-body h4");
    await cardTitle.first().waitFor();
    const product = page.locator(".card-body");
    const count = await product.count();
    for(let i=0; i<count; i++) {
        if(await product.nth(i).locator("h4").textContent() === productName) {
            await product.nth(i).getByRole("button", { name: /Add/ }).click();
            break
        }
    }
})