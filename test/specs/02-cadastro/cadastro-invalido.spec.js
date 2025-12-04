const SignupPage = require("../../pageobjects/cadastro.page")
const testData = require("../../data/cadastro-invalido-data.json")

describe("Cadastro – Cenários Negativos (Data-Driven)", () => {
  beforeEach(async () => {
    await SignupPage.openSignupForm()
  })

  testData.forEach((data) => {
    it(`Realizar cadastro com ${data.description}`, async () => {
      await SignupPage.signup(data.email, data.password, data.repeatPassword)

      if (data.expectError === "passwordMismatch") {
        await expect(SignupPage.passwordMismatchError).toBeDisplayed()
      }

      if (data.expectError === "passwordShort") {
        await expect(SignupPage.passwordShortError).toBeDisplayed()
      }

      if (data.expectError === "emailInvalid") {
        await expect(SignupPage.emailInvalidError).toBeDisplayed()
      }
    })
  })
})
