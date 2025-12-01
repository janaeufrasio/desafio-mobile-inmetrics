const LoginPage = require("../../pageobjects/login.page")

describe("Login - Cenário Positivo", () => {
  it("Realizar login com sucesso", async () => {
    await LoginPage.openLogin()

    await LoginPage.login("admin@admin.com", "admin123")

    await LoginPage.modalSuccess.waitForDisplayed({ timeout: 15000 })

    await LoginPage.confirmSuccessAlert()
  })
})
