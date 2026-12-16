import { test, expect } from "@playwright/test"

test("rahul sheety test url", async ({ page }) => {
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
});

test("UI Control", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator('//input[@id="username"]').waitFor();
    await page.locator('//input[@id="username"]').fill("rahulshettyacademy");
    await page.locator('//input[@id="password"]').waitFor();
    await page.locator('//input[@id="password"]').fill("Learning@830$3mK2");
    const dropDown = page.locator("select.form-control");
    await dropDown.selectOption("consult");
    await page.locator('//input[@id="signInBtn"]').waitFor();
    await page.locator('//input[@id="signInBtn"]').click();
});

test("Chiled windows", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documnetLink = page.locator("//a[contains(@href, 'documents-request')]");

    const [newPage] = await Promise.all([
        page.waitForEvent('popup'),
        await documnetLink.click(),
    ])
    await newPage.waitForLoadState();
    await newPage.locator("//a[contains(text(), 'mentor@rahulshettyacademy.com')]").waitFor();
    expect(await newPage.locator("//a[contains(text(), 'mentor@rahulshettyacademy.com')]")).toBeVisible();
    const text = await newPage.locator('.red').textContent();
    const arrayTest = text?.split("@");
    const email = arrayTest?.[1]?.split(" ")[0];
    await page.bringToFront();    // ...
    if (!email) {
        throw new Error("Could not extract the email domain");
    }
    await page.locator('//input[@id="username"]').waitFor();
    await page.locator('#username').fill(email);

});

test("Select anthor particula product", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator('//input[@id="userEmail"]').waitFor();
    await page.locator('//input[@id="userEmail"]').fill("sravankannagaddam@gmail.com");
    await page.locator('//input[@id="userPassword"]').waitFor();
    await page.locator('//input[@id="userPassword"]').fill("Anjan@9908");
    await page.locator('//input[@id="login"]').waitFor();
    await page.locator('//input[@id="login"]').click();
    const titleCard = page.locator(".card-body b");
    await titleCard.first().waitFor();
    const productName1 = "iphone 13 pro";
    const product1 = page.locator(".card-body");
    const count = await product1.count();
    for (let i = 0; i < count; i++) {
        if (await product1.nth(i).locator("b").textContent() === productName1) {
            await product1.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }

});


test("amazon add product", async ({ page }) => {
    await page.goto("https://www.amazon.in/s?k=samsug&crid=OPMH0FNYY9EH&sprefix=samsug%2Caps%2C262&ref=nb_sb_noss_2");
    await page.pause();
    const phonetitle = "Galaxy F70e 5G (Limelight Green, 128 GB) (4 GB RAM) | 6000 mAh Battery | Dimensity 6300 | Octa Core Processor | 6.74";
    const phone = page.locator(".puisg-col");
    const count = await phone.count();
    for (let i = 0; i < count; i++) {
        if (await phone.nth(i).locator("a").textContent() === phonetitle) {
            await phone.nth(i).locator('//input[@name="submit.addToCart"]').click();
            break;
        }
    }
})

test.only("Select one particula product", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator('//input[@id="userEmail"]').waitFor();
    await page.locator('//input[@id="userEmail"]').fill("sravankannagaddam@gmail.com");
    await page.locator('//input[@id="userPassword"]').waitFor();
    await page.locator('//input[@id="userPassword"]').fill("Anjan@9908");
    await page.locator('//input[@id="login"]').waitFor();
    await page.locator('//input[@id="login"]').click();
    const titleCard = page.locator(".card-body b");
    await titleCard.first().waitFor();
    const products = page.locator(".card-body");
    const productName = "ZARA COAT 3";
    const count = await products.count();
    for (let i = 0; i < count; i++) {
        if (await products.nth(i).locator("b").textContent() === productName) {
            await products.nth(i).locator("text= Add To Cart").click();
            break
        }

    }
    await page.locator('//button[@routerlink="/dashboard/cart"]').click();
    await page.locator("div li").first().waitFor();
    const boolean = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(boolean).toBeTruthy();
    await page.locator("//button[contains(text(),'Checkout')]").waitFor();
    await page.locator("//button[contains(text(),'Checkout')]").click();
    await page.locator('//input[@placeholder="Select Country"]').waitFor();
    await page.locator('//input[@placeholder="Select Country"]').click();
    await page.locator('//input[@placeholder="Select Country"]').waitFor();
    await page.locator('//input[@placeholder="Select Country"]').click();
    await page.locator('//input[@placeholder="Select Country"]').pressSequentially("ind", { delay: 100 });
    const dropDown = page.locator('.ta-results');
    await dropDown.waitFor();
    const optionCount = await dropDown.locator('button').count();
    for (let i = 0; i < optionCount; i++) {
        const text = await dropDown.locator('button').nth(i).textContent();
        if (text === " India") {
            await dropDown.locator('button').nth(i).click();
            break;
        }
    }
    await page.locator('.action__submit').waitFor();
    await page.locator('.action__submit').click();
    await expect(page.locator('.hero-primary')).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
    console.log(orderId);
    await page.locator('//button[@routerlink="/dashboard/myorders"]').waitFor();
    await page.locator('//button[@routerlink="/dashboard/myorders"]').click();
    const rows = page.locator("tbody tr");
    await rows.first().waitFor();
    for (let i = 0; i < await rows.count(); i++) {
        const rowOrderId = await rows.nth(i).locator("th").innerText();
        if (orderId?.includes(rowOrderId)) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    await expect(page.locator('.email-preheader')).toHaveText("Thank you for Shopping With Us");
    const orderIdDetails = await page.locator('.col-text').innerText();
    expect(orderId?.includes(orderIdDetails)).toBeTruthy();
});

