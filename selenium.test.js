const { Builder, By, until } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

jest.setTimeout(30000);

let driver;

beforeAll(async () => {
  driver = await new Builder()
    .forBrowser("chrome")
    .setChromeOptions(new chrome.Options())
    .build();
});

afterAll(async () => {
  if (driver) {
    await driver.quit();
  }
});

test('should open homepage - and check the title is "Home"', async () => {
  await driver.get("http://localhost:3000/");
  await driver.wait(until.titleIs("Home"), 10000);
  const title = await driver.getTitle();
  expect(title).toBe("Home");
});

test('should open contact page - and check the title is "Contact Us"', async () => {
  await driver.get("http://localhost:3000/contact");
  await driver.wait(until.titleIs("Contact Us"), 10000);
  const title = await driver.getTitle();
  expect(title).toBe("Contact Us");
});

test("should sign up for more info via email - and check the message", async () => {
  const email = "amoytest@gmail.com";

  await driver.get("http://localhost:3000/contact");
  await driver.wait(until.titleIs("Contact Us"), 10000);

  const input = await driver.wait(
    until.elementLocated(By.css('input[type="text"], input')),
    10000
  );
  await driver.wait(until.elementIsVisible(input), 10000);
  await driver.wait(until.elementIsEnabled(input), 10000);

  await input.clear();
  await input.sendKeys(email);

  const submit = await driver.wait(
    until.elementLocated(By.css('input[type="submit"], button')),
    10000
  );
  await driver.wait(until.elementIsVisible(submit), 10000);
  await submit.click();

  await driver.wait(async () => {
    const source = await driver.getPageSource();
    return source.includes("More info coming to") && source.includes(email);
  }, 10000);

  const pageSource = await driver.getPageSource();
  expect(pageSource).toContain("More info coming to");
  expect(pageSource).toContain(email);
});
