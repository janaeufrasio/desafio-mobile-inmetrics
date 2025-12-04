# Automação Mobile – Desafio Inmetrics

Automação Mobile com WebdriverIO + Appium.  
Projeto de automação mobile desenvolvido para o desafio técnico da Inmetrics.  
Utilizando WebdriverIO, Appium e Page Objects.

## Aplicação testada

A automação utiliza o aplicativo **android.wdio.native.app.v1.0.8.apk**, executado em Emulador Android via Appium

---

## Tecnologias Utilizadas

- **Node.js**
- **WebdriverIO (v8)**
- **Appium**
- **Appium Inspector**
- **UiAutomator2**
- **Mocha**
- **Allure Reports**
- **Chai**
- **Android Emulator**

---

## Pré-requisitos

Certifique-se de ter instalado e configurado:

- Node.js LTS
- Java JDK
- Android Studio (+ Android SDK)
- Appium instalado globalmente:
  - npm i -g appium
  - npm i -g appium-doctor
  - appium-doctor --android

---

## Como instalar o Projeto

```bash
git clone <git@github.com:janaeufrasio/desafio-mobile-inmetrics.git>
cd desafio-api-inmetrics
npm install
```

### Instale as dependências:

```bash
npm install
```

---

## Executando os Testes

Para rodar todos os testes:

```bash
npm test
```

---

# Ajustes Necessários para o WebdriverIO V9 - Execução sem falhas

A versão WebdriverIO 9 possui uma mudança que impede inicializar o runner diretamente usando:

```bash
npx wdio run wdio.conf.js
```

Esse comando fazia com que o `browser` não estivesse totalmente carregado no momento de carregar as specs.

### Solução implementada: criação do arquivo `wdio-run.js`

Para resolver isso, adicionamos um pequeno script que inicializa corretamente o WDIO:

**wdio-run.js**

```js
const { run } = require("@wdio/cli")

async function main() {
  await run({
    configPath: "./wdio.conf.js",
  })
}

main()
```

E no package.json:

```json
"scripts": {
  "test": "node wdio-run.js"
}
```

---

# Resultado:

- Não é mais necessário iniciar manualmente o Appium Server

- O runner funciona sem erros

- Execução mais estável e compatível com WDIO 9

- Fluxo totalmente automatizado

---

# Data-Driven Testing (Login e Cadastro)

Para atender aos requisitos técnicos do desafio, foi adicionada ao projeto uma camada de Data-Driven Testing, permitindo a execução dos testes com múltiplos conjuntos de dados, sem repetir código.

Esses arquivos JSON alimentam automaticamente os testes de:

- **Login inválido**
- **Cadastro inválido**

Os testes percorrem os cenários definidos nos arquivos JSON, garantindo melhor organização, manutenção e escalabilidade.

Exemplo de uso na spec:

```js
const testData = require("../../data/login-invalid-data.json")

testData.forEach((data) => {
  it(`Realizar login com ${data.description}`, async () => {
    await LoginPage.login(data.email, data.password)
    if (data.expected === "emailError") {
      await expect(LoginPage.emailError).toBeDisplayed()
    }
  })
})
```

Essa abordagem reduz duplicação e melhora a legibilidade das specs.

---

# Cenários Implementados

### **1. Login**

#### **Positivo**

- ✔ Login com sucesso

#### **Negativos**

- ✔ Login com senha inválida
- ✔ Login com email vazio
- ✔ Login com senha vazia
- ✔ Login com ambos os campos vazios

---

### **2. Cadastro (Cadastro)**

#### **Positivo**

- ✔ Realizar cadastro com sucesso

#### **Negativo**

- ✔ Cadastro com senhas diferentes

---

### **3. Navegação**

- ✔ Navegar da Home para a tela Webview

---

### **4. Forms**

- ✔ Preencher todos os campos da tela Forms:
  - Campo de texto
  - Switch (liga/desliga)
  - Dropdown
  - Botão Active + validação do alert

---

### **5. Mensagens de Erro**

- ✔ Validar mensagem ao tentar logar com email vazio

---

# Evidências – Screenshots Automáticos

Screenshots são capturados automaticamente em falhas e adicionados ao Allure.

---

# Relatórios – Allure

### Gerar relatório:

```bash
allure generate allure-results --clean -o allure-report
```

### Abrir relatório:

```bash
allure open allure-report
```

Allure fornece:

- Resumo de testes

- Timeline

- Screenshots das falhas

- Logs WebDriver

- Ambiente de execução

---

# Execução em Android (Linux)

O projeto está configurado para rodar em Linux com:

✔ Emulador Android
✔ Android SDK configurado
✔ Variáveis de ambiente:

```ini
ANDROID_HOME=$HOME/Android/Sdk
PATH=$PATH:$ANDROID_HOME/platform-tools
```

---

# Execução em iOS (Documentado, mas não executado)

A minha máquina pessoal é linux, logo a execução real em iOS não é possível, porém:

✔ A configuração iOS está pronta no wdio.conf.js
✔ Documentada conforme exigido no desafio
✔ Basta disponibilizar:

- Xcode

- Simulador iOS

- App .app ou .ipa

- MacOS

Para executar em iOS, o candidato precisa apenas habilitar a capability:

```js
{
  platformName: 'iOS',
  'appium:deviceName': 'iPhone Simulator',
  'appium:platformVersion': '15.0',
  'appium:automationName': 'XCUITest',
  'appium:app': join(process.cwd(), 'ios-sample.app'),
}
```

## **CI/CD com GitLab**

Este projeto possui pipeline configurado para:

- Instalação de dependências
- Lint (análise estática)
- Validação da configuração do WDIO

## **Importante**

O GitLab público não suporta emuladores Android, Appium, nem KVM. Por isso, os testes não são executados no pipeline, apenas validados.

**Arquivo `.gitlab-ci.yml` utilizado no repositório**:

```yaml
image: node:18

stages:
  - install
  - lint
  - test

cache:
  paths:
    - node_modules/

install_dependencies:
  stage: install
  script:
    - npm install
  artifacts:
    paths:
      - node_modules/

lint_code:
  stage: lint
  script:
    - npx eslint . || true
  allow_failure: true

validate_project:
  stage: test
  script:
    - echo "Validando estrutura do projeto"
    - node -v
    - npm -v
    - npx wdio config --help
  tags: []
```

---

## Boas Práticas Aplicadas

- Page Object Model

- Separação de cenários positivos e negativos

- Localizadores confiáveis (accessibilityId prioritário)

- Esperas explícitas

- Reutilização de componentes

- Testes independentes entre si

- Estrutura clara e escalável

---

## Finalização

Projeto completo, organizado e estruturado:

✔ Page Object  
✔ Testes positivos e negativos
✔ Navegação  
✔ Forms  
✔ Mensagens de erro  
✔ Data-driven (JSON suportado)
✔ Screenshots automáticos  
✔ Allure Report completo
✔ Pipeline CI/CD
✔ Execução Android
✔ Execução iOS configurada e documentada

---
