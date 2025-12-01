const LoginPage = require("../../pageobjects/login.page")

describe("Mensagens de Erro - Login", () => {
  it("Validar mensagem de erro ao tentar logar com email vazio", async () => {
    await $("~Login").click()

    await LoginPage.login("", "admin123")

    await expect(LoginPage.emailError).toBeDisplayed()
  })
})
