class FormsPage {
  // botão na home que abre Forms
  get homeFormsButton() {
    return $("~Forms")
  }

  // campo de texto
  get inputText() {
    return $("~text-input")
  }

  // switch
  get switch() {
    return $("~switch")
  }
  get switchText() {
    return $("~switch-text")
  }

  get dropdownTrigger() {
    const byId =
      '//*[@resource-id="com.wdiodemoapp:id/text_input" or @resource-id="text_input"]'
    return $(byId)
  }

  // opções do diálogo (usa android:id/text1)
  optionByText(text) {
    return $(`//*[@resource-id="android:id/text1" and @text="${text}"]`)
  }

  // botão Active
  get activeButton() {
    return $(
      '//android.view.ViewGroup[@content-desc="button-Active"]/android.view.ViewGroup'
    )
  }

  // alerta
  get alertContainer() {
    return $('//*[@resource-id="android:id/parentPanel"]')
  }
  get alertTitle() {
    return $('//*[@resource-id="android:id/alertTitle"]')
  }
  get alertMessage() {
    return $('//*[@resource-id="android:id/message"]')
  }
  // usar xpath para evitar seleção CSS inválida
  get alertOkButton() {
    return $('//android.widget.Button[@resource-id="android:id/button1"]')
  }

  // abrir tela Forms
  async openForms() {
    await this.homeFormsButton.waitForDisplayed({ timeout: 8000 })
    await this.homeFormsButton.click()

    await driver.waitUntil(
      async () => {
        const existsText = await this.inputText.isDisplayed().catch(() => false)
        const existsDd = await this.dropdownTrigger
          .isDisplayed()
          .catch(() => false)
        return existsText || existsDd
      },
      {
        timeout: 8000,
        timeoutMsg: "Forms screen did not load in time",
      }
    )
  }

  // preencher campo texto
  async fillText(value) {
    await this.inputText.waitForDisplayed({ timeout: 5000 })
    await this.inputText.clearValue()
    await this.inputText.setValue(value)
  }

  // switch para on/off
  async setSwitch(shouldBeOn = true) {
    await this.switch.waitForDisplayed({ timeout: 5000 })
    const checkedAttr = await this.switch
      .getAttribute("checked")
      .catch(() => null)
    let isOn = null
    if (checkedAttr !== null) {
      isOn = checkedAttr === "true" || checkedAttr === true
    } else {
      // fallback: tenta ler texto do switchText
      const switchTxt = await this.switchText.getText().catch(() => "")
      if (switchTxt) {
        isOn = !/OFF/i.test(switchTxt)
      }
    }

    if (isOn === null) {
      await this.switch.click()
      return
    }

    if (isOn !== shouldBeOn) {
      await this.switch.click()
    }

    await this.switchText.waitForDisplayed({ timeout: 3000 }).catch(() => {})
  }

  // selecionar item do dropdown
  async selectDropdown(optionText) {
    await this.dropdownTrigger.waitForDisplayed({ timeout: 5000 })
    await this.dropdownTrigger.click()

    await driver.waitUntil(
      async () => {
        const opt = await this.optionByText(optionText).catch(() => null)
        return opt ? await opt.isDisplayed().catch(() => false) : false
      },
      { timeout: 5000, timeoutMsg: `Option ${optionText} not shown` }
    )

    const option = this.optionByText(optionText)
    await option.click()
  }

  // clicar Active e confirmar alerta
  async clickActiveAndConfirm(
    expectTitle = "This button is",
    expectMessage = "This button is active"
  ) {
    await this.activeButton.waitForDisplayed({ timeout: 5000 })
    await this.activeButton.click()

    await this.alertContainer.waitForDisplayed({ timeout: 5000 })
    await this.alertTitle.waitForDisplayed({ timeout: 3000 })
    await this.alertMessage.waitForDisplayed({ timeout: 3000 })

    // textos se forem informados
    if (expectTitle) {
      const titleText = await this.alertTitle.getText()
      expect(titleText).toContain(expectTitle)
    }

    if (expectMessage) {
      const messageText = await this.alertMessage.getText()
      expect(messageText).toContain(expectMessage)
    }

    // confirmar OK
    await this.alertOkButton.waitForDisplayed({ timeout: 3000 })
    await this.alertOkButton.click()

    // garante que o alerta desapareceu
    await driver.waitUntil(
      async () => {
        return !(await this.alertContainer.isDisplayed().catch(() => false))
      },
      { timeout: 4000, timeoutMsg: "Alert did not disappear" }
    )
  }
}

module.exports = new FormsPage()
