const FormsPage = require("../../pageobjects/forms.page")

describe("Forms - Preenchimento", () => {
  it("Preencher a página forms corretamente", async () => {
    await FormsPage.openForms()

    await FormsPage.fillText("Automação com WebdriverIO")

    await FormsPage.setSwitch(true)

    await FormsPage.selectDropdown("webdriver.io is awesome")

    await FormsPage.clickActiveAndConfirm(
      "This button is",
      "This button is active"
    )

    await expect(FormsPage.alertContainer).not.toBeDisplayed()

    const finalText = await FormsPage.inputText.getText()
    expect(finalText).toContain("Automação com WebdriverIO")
  })
})
