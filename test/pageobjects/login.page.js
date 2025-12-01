class LoginPage {
  get inputEmail() {
    return $("~input-email")
  }

  get inputPassword() {
    return $("~input-password")
  }

  get buttonLogin() {
    return $("~button-LOGIN")
  }

  // alerta de sucesso
  get modalSuccess() {
    return $('//*[@text="Success"]')
  }

  get buttonOkAlert() {
    return $('//android.widget.Button[@resource-id="android:id/button1"]')
  }
  // mensagens de erro
  get emailError() {
    return $(
      '//android.widget.TextView[@text="Please enter a valid email address"]'
    )
  }

  get passwordError() {
    return $('//*[contains(@text, "Please enter at least 8 characters")]')
  }

  async openLogin() {
    await $("~Login").click()
  }

  async login(email, password) {
    await this.inputEmail.waitForDisplayed()
    await this.inputEmail.clearValue()
    await this.inputEmail.setValue(email)

    await this.inputPassword.clearValue()
    await this.inputPassword.setValue(password)

    await this.buttonLogin.click()
  }

  async confirmSuccessAlert() {
    await this.buttonOkAlert.waitForDisplayed({ timeout: 15000 })
    await this.buttonOkAlert.click()
  }
}

module.exports = new LoginPage()
