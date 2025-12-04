const { join } = require("path")
const fs = require("fs")

exports.config = {
  //
  //
  //
  workers: 1,

  runner: "local",

  specs: ["./test/specs/**/*.spec.js"],

  maxInstances: 1,

  capabilities: [
    {
      //ANDROID
      platformName: "Android",
      "appium:deviceName": "Android Emulator",
      "appium:platformVersion": "16",
      "appium:automationName": "UiAutomator2",
      "appium:app": join(process.cwd(), "android.wdio.native.app.v1.0.8.apk"),
      "appium:autoGrantPermissions": true,
      "appium:newCommandTimeout": 3600,
      "appium:connectHardwareKeyboard": true,
      "appium:maxInstances": 1,
    },

    // iOS - configuração para rodar em macOs
    /*
    {
      platformName: 'iOS',
      'appium:deviceName': 'iPhone Simulator',
      'appium:platformVersion': '15.0',
      'appium:automationName': 'XCUITest',
      'appium:app': join(process.cwd(), 'ios-sample.app'),
      'appium:newCommandTimeout': 3600
    },
    */
  ],

  services: [
    [
      "appium",
      {
        command: "appium",
        args: {
          port: 4723,
          basePath: "/",
        },
      },
    ],
  ],

  reporters: [
    "spec",
    [
      "allure",
      {
        outputDir: "allure-results",
        disableWebdriverStepsReporting: true,
        disableWebdriverScreenshotsReporting: false,
      },
    ],
  ],

  framework: "mocha",
  mochaOpts: {
    ui: "bdd",
    timeout: 60000,
  },

  //
  // SCREENSHOTS
  //
  afterTest: async function (test, context, { error }) {
    if (error) {
      await browser.takeScreenshot()
    }
  },

  //
  // ENVIRONMENT PROPERTIES
  //
  onComplete: function () {
    const path = "./allure-results/environment.properties"

    const content =
      `Device=Android Emulator\n` +
      `Platform=Android\n` +
      `Automation=WebdriverIO + Appium\n`

    if (!fs.existsSync("./allure-results")) {
      fs.mkdirSync("./allure-results")
    }

    fs.writeFileSync(path, content)
  },
}
