class HomePage {
  get btnLogin() {
    return $("~Login")
  }
  get btnForms() {
    return $("~Forms")
  }

  get btnWebview() {
    return $("~Webview")
  }

  async openWebview() {
    await this.btnWebview.waitForDisplayed()
    await this.btnWebview.click()
  }

  async goToLogin() {
    await this.btnLogin.waitForDisplayed({ timeout: 5000 })
    await this.btnLogin.click()
  }

  async goToForms() {
    await this.btnForms.waitForDisplayed({ timeout: 5000 })
    await this.btnForms.click()
  }

  async goToWebview() {
    await this.btnWebview.waitForDisplayed({ timeout: 5000 })
    await this.btnWebview.click()
  }
}

module.exports = new HomePage()
