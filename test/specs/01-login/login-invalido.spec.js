const LoginPage = require("../../pageobjects/login.page")

describe("Login - Cenários Negativos", () => {
  beforeEach(async () => {
    await LoginPage.openLogin()
  })

  it("Realizar login com senha inválida", async () => {
    await LoginPage.login("teste@teste.com.br", "123")
    await expect(LoginPage.passwordError).toBeDisplayed()
  })

  it("Realizar login com email vazio", async () => {
    await LoginPage.login("", "admin123")
    await expect(LoginPage.emailError).toBeDisplayed()
  })

  it("Realizar login com senha vazia", async () => {
    await LoginPage.login("teste@teste.com", "")
    await expect(LoginPage.passwordError).toBeDisplayed()
  })

  it("Realizar login com ambos os campos vazios", async () => {
    await LoginPage.login("", "")

    await expect(LoginPage.emailError).toBeDisplayed()
    await expect(LoginPage.passwordError).toBeDisplayed()
  })
})
