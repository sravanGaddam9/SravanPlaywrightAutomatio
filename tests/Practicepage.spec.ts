import {test, expect} from "@playwright/test";

test("practice test", async ({ page }) => {
    await page.goto("https://demo.testautomationtv.com/products");
    const productName = "Wireless Keyboard";
    const product = page.locator('.col-md-4');
    await product.first().waitFor();
    const count = await product.count();
    for(let i = 0; i<count; i++) {
        if(await product.nth(i).locator("h3").textContent() === productName) {
            await product.nth(i).locator('//button[@data-testid="add-to-cart"]').click();
            break;
        }
    }
    expect(await page.locator('//span[@data-testid="cart-qty-badge"]').first()).toHaveText("In cart: 1");
    await page.pause();
})