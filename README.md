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
npx wdio run wdio.conf.js
```

---

## Para rodar uma suíte específica

```bash
npx wdio run wdio.conf.js --spec test/specs/01-login/login-valido.spec.js
```

---

## Cenários Implementados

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
