const SignupPage = require("../../pageobjects/cadastro.page")

describe("Cadastro - Cenário Positivo", () => {
  it("Realizar cadastro com sucesso", async () => {
    await SignupPage.openSignupForm()

    await SignupPage.signup("novo@teste.com", "senha123", "senha123")

    // valida modal
    await expect(SignupPage.modalSuccess).toBeDisplayed()
    await expect(SignupPage.successTitle).toBeDisplayed()
    await expect(SignupPage.successMessage).toBeDisplayed()

    await SignupPage.confirmSuccess()

    // após clicar OK, volta para tela signup com campos preenchidos
    await expect(SignupPage.inputEmail).toBeDisplayed()
    await expect(SignupPage.inputPassword).toBeDisplayed()
    await expect(SignupPage.inputRepeatPassword).toBeDisplayed()
  })
})
