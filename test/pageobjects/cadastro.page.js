class SignupPage {
  // botões e navegação
  get buttonSignupTab() {
    return $('//android.widget.TextView[@text="Sign up"]')
  }

  // campos
  get inputEmail() {
    return $("~input-email")
  }

  get inputPassword() {
    return $("~input-password")
  }

  get inputRepeatPassword() {
    return $("~input-repeat-password")
  }

  // botao SIGN UP
  get buttonSubmitSignup() {
    return $('//android.widget.TextView[@text="SIGN UP"]')
  }

  // modal de sucesso
  get modalSuccess() {
    return $(
      '//android.widget.LinearLayout[@resource-id="android:id/parentPanel"]'
    )
  }

  get successTitle() {
    return $('//*[@text="Signed Up!"]')
  }

  get successMessage() {
    return $('//*[@text="You successfully signed up!"]')
  }

  get buttonOkAlert() {
    return $('//android.widget.Button[@resource-id="android:id/button1"]')
  }

  // senhas diferentes
  get passwordMismatchError() {
    return $(
      '//android.widget.TextView[@text="Please enter the same password"]'
    )
  }

  // senha curta (<8 chars)
  get passwordShortError() {
    return $(
      '//android.widget.TextView[@text="Please enter at least 8 characters"]'
    )
  }

  // email inválido
  get emailInvalidError() {
    return $(
      '//android.widget.TextView[@text="Please enter a valid email address"]'
    )
  }

  // ações
  async openSignupForm() {
    await $("~Login").click()
    await this.buttonSignupTab.click()
  }

  async signup(email, password, repeatPassword) {
    await this.inputEmail.waitForDisplayed()

    await this.inputEmail.clearValue()
    await this.inputEmail.setValue(email)

    await this.inputPassword.clearValue()
    await this.inputPassword.setValue(password)

    await this.inputRepeatPassword.clearValue()
    await this.inputRepeatPassword.setValue(repeatPassword)

    await this.buttonSubmitSignup.click()
  }

  async confirmSuccess() {
    await this.buttonOkAlert.waitForDisplayed({ timeout: 10000 })
    await this.buttonOkAlert.click()
  }
}

module.exports = new SignupPage()
