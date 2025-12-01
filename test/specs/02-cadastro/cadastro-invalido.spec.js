const SignupPage = require("../../pageobjects/cadastro.page")

describe("Cadastro - Cenário Negativo", () => {
  beforeEach(async () => {
    await SignupPage.openSignupForm()
  })

  it("Realizar cadastro com senhas diferentes", async () => {
    await SignupPage.signup("teste@teste.com", "senha123", "outrasenha")

    await expect(SignupPage.passwordMismatchError).toBeDisplayed()
  })
})
