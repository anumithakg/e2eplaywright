import { EnvVariableManager } from "../pages/util/envVariableManager";

const path = require('path');
const browser = 'chrome';
const resultsDir = path.resolve('./', 'reports');
const pathToEnvConfig = path.resolve(__dirname + `/env`);
const env = EnvVariableManager.getEnv();
require('custom-env').env(env, pathToEnvConfig);

const baseURL = EnvVariableManager.getTestAccountURL();
const config = {
    reporter: [
        ['junit', { outputFile: `${resultsDir}/junit/results.xml` }],
        ['line', { outputFolder: `${resultsDir}/line` }],
        ['html', { open: 'never', outputFolder: `${resultsDir}/html` }],
        ['allure-playwright', {
            outputFolder: `${resultsDir}/allure-results`,
            detail: true,
            suiteTitle: false,
            environmentInfo: {
                environment: `${env}`,
                account: `${process.env.ACCOUNT_NAME}`,
                browser: `${browser}`
            }
        }]
    ],

    retries: 0,
    workers: 1,
    timeout: 5 * 60 * 1000,
    testIgnore: /.*collection.spec.ts/,
    expect: {
        timeout: 30000,
        toMatchSnapshot: {
            maxDiffPixels: 200,
            threshold: 0.5
        }
    },
    projects: [{
        name: 'Enterprise',
        testDir: '../specs/functional/enterprise/'
    },
    {
        name: 'FMP',
        testDir: '../specs/functional/fmp/'
    }],
    use: {
        baseURL,
        channel: browser,
        headless: true,
        launchOptions: {
            args: ['--no-sandbox'],
            ignoreDefaultArgs: ['--hide-scrollbars'],
        },
        viewport: { width: 1920, height: 1080 },
        screenshot: 'on',
        trace: 'on',
        ignoreHTTPSErrors: true,
        permissions: ['geolocation'],
        video: 'retain-on-failure',
        actionTimeout: 30 * 1000,
        navigationTimeout: 30 * 1000,
        testIdAttribute: 'data-e2e'
    }
};
module.exports = config;
