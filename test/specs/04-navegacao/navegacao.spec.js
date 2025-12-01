const HomePage = require("../../pageobjects/home.page")

describe("Navegação", () => {
  it("Navegar da tela Home para tela Webview", async () => {
    await HomePage.btnWebview.waitForDisplayed()

    await HomePage.openWebview()

    const webviewScreen = $(
      '//*[contains(@text, "Webview") or contains(@content-desc, "Webview")]'
    )
    await webviewScreen.waitForDisplayed()

    expect(await webviewScreen.isDisplayed()).toBe(true)
  })
})
