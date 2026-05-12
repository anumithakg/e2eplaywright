# How to run

```shell
yarn install
yarn e2e
```

## Override and Target

The main target is `e2e` to run all the test that are defined in the project, you can override some configuration.

By default the test will run headless, so you will not see anything. To disable headless mode, you can pass `--headed` 
as parameter in your command and this will run tests in headed mode.

```
yarn e2e --headed
```

Override env variables:

  - `ENV` - change the environment to test. The default is equvalent to `ENV=qa1`.
  - `LOGIN_USER`/ `LOGIN_PASSWORD` / `ACCOUNT_NAME` - information of account and user credentials.
    e.g. `ENV=<> LOGIN_USER=<> LOGIN_PASSWORD=<> ACCOUNT_NAME=<> yarn <COMMAND>`
  - `ENV=qa2 yarn e2e` where the file config/env/.env.qa2 is defined

## Env variables

| Variable                       | Description                                                              |
|--------------------------------|--------------------------------------------------------------------------|
| `LOGIN_USER`/ `LOGIN_PASSWORD` | user credentials, they are preset on the config/env/env.<ENV> file       |
| `ACCOUNT_NAME`                 | The Account to use                                                       |
| `ENV`                          | The environement to test. If this is not set tests will run against QA1` |
| `ACCOUNT_ID`                   | The ID of the account to use                                             |

## Running Tests

- To run all tests
  - Execute: `yarn e2e`
- To run specific test file
  - Execute: `yarn e2e <specFileName> for instance, yarn e2e collection.spec.js`
- To run a set of test files
  - Execute: `yarn e2e  <folderName1>/<specFileName>/ <folderN>ame2/<specFileName>/`
- To run all test files from a specific folder
  - Execute: `yarn e2e <folderName>`
- To run all test files from multiple folders
  - Execute: `yarn e2e <folderName1> <folderName2>`
  
# Reporting

A set of reports are already defined. By default we run with line and Allure:

- Allure: In jenkins is already available in the result, instead to generate locally run: `yarn generate-allure-report`.
- line and junit: Generate the screenshot along with the XML result file, to open a trace file, to check what is going on, 
  run: `npx playwright show-trace trace.zip` or simply drop inside [https://trace.playwright.dev/](https://playwright.
  dev/docs/trace-viewer)
- HTML reporting (disabled by default) - Generate an HTML report as combination of line and junit, add HTML in the array of 
  reporters in the configuration file `config/playwright.config.js`, this generates the report in 
  the folder `playwright-report/index.html`. Simply open this, or just run that will open for you in the browser: `npx playwright 
  show-report`

# Project structure

Docs

- Various documents
- Test coverage
- Migration training material

Setup

- Setup folder to prepare api call for the tests, these are file related to testing environment configuration
- Data: data need to setup action
Specs:
- Test scenarios

Pages

- Page objects
- Common: general class usable by other PO or directly specs, check description at the top of each common file, each must have one
- Util: general util usable by other PO or directly specs, check description at the top of each common file, each must have one

Config

- Configuration of the project to run the e2e
- Default environment variable for each environment we usually target the test to.

## TODO - complete the template before sharing with the rest of the team

- spec and pages inside the folder docs/oldTestToMigrate need to be removed, once we prepare the templating.
- clarify what media library is, seems a credential user, check envVariableManager.js
- es lint rules to setup.
- migrate to TS?
- Not recommended to use 'any' keyword in TS script,as it is likely to cause unexpected behaviors.

## Do's and Don'ts

- Not to create a wrapper of built-in method if there is only one line code.
- Not to use hard sleeps.
- Not to write return await (it's redundant).
- Never access process.env variable directly in page object.
- Avoid adding wait(until required) before clicking on any element. Playwright waits for elements to be actionable prior to performing actions.
- Use **data-e2e** attribute to locate any element if not present ask Dev to add it.
- Do not access playwright config file directly as it can change or even get override by command line.
