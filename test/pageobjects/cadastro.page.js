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

  // botão SIGN UP
  get buttonSubmitSignup() {
    return $('//android.widget.TextView[@text="SIGN UP"]')
  }

  // modal de sucesso
  get modalSuccess() {
    return $(
      '//android.widget.LinearLayout[@resource-id="android:id/parentPanel"]'
    )
  }

  get passwordMismatchError() {
    return $(
      '//android.widget.TextView[@text="Please enter the same password"]'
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

  async openSignupForm() {
    await $("~Login").click() // entra na tela de login
    await this.buttonSignupTab.click() // muda para aba signup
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
    await this.buttonOkAlert.waitForDisplayed({ timeout: 15000 })
    await this.buttonOkAlert.click()
  }
}

module.exports = new SignupPage()
