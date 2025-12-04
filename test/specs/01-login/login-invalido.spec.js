const LoginPage = require("../../pageobjects/login.page")
const testData = require("../../data/login-invalido-data.json")

describe("Login – Cenários Negativos (Data-Driven)", () => {
  beforeEach(async () => {
    await LoginPage.openLogin()
  })

  testData.forEach((data) => {
    it(`Realizar login com ${data.description}`, async () => {
      await LoginPage.login(data.email, data.password)

      if (data.expectError === "emailError") {
        await expect(LoginPage.emailError).toBeDisplayed()
      }

      if (data.expectError === "passwordError") {
        await expect(LoginPage.passwordError).toBeDisplayed()
      }

      if (data.expectError === "both") {
        await expect(LoginPage.emailError).toBeDisplayed()
        await expect(LoginPage.passwordError).toBeDisplayed()
      }
    })
  })
})
