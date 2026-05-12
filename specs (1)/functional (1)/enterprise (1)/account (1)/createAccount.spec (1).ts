import {test} from '@playwright/test';
import {BrowserContext, Page} from 'playwright-core';
import {Enterprise} from '../../../../pages/enterprise/enterprise';
import {BrowserUtil} from '../../../../pages/util/browserUtil';
import {FlexTestUtil} from 'flex-basepage';
import {constants} from '../../../../setup/enterprise/data/constants';
import {Login} from '../../../../pages/login/login';
import {AccountProxy} from '../../../../setup/enterprise/account';

let enterprise: Enterprise;
let browserObject: { browserContext: BrowserContext, page: Page };

test.beforeAll(async ({browser}) => {

    browserObject = await BrowserUtil.startBrowserForEnterprise(browser, constants.accounts.master);
    enterprise = new Enterprise(browserObject.page);
});

test.describe('Create new account in Master', () => {

    let accountName = 'playwrightautomationaccount' + new Date().getTime();

    test('User should be able to create new account in Master', async () => {

        await enterprise.rightPanel.togglePanel.clickAccountMenuFromTogglePanel();
        await enterprise.account.createNewAccount(accountName);

        // enable the account and verify the login page
        await enterprise.account.enableAccount();
        await enterprise.account.hostUrl.click();

        // Wait for new tab
        let newTab = await BrowserUtil.getNewTab(browserObject.browserContext);
        await FlexTestUtil.expect(await new Login(newTab).loginButton).toBeVisible();
        await newTab.close();

        // disable the account and verify the authentication error
        await enterprise.account.disableAccount();
        await enterprise.account.hostUrl.click();

        // Wait for new tab
        newTab = await BrowserUtil.getNewTab(browserObject.browserContext);
        await FlexTestUtil.expect(await new Login(newTab).authenticationError).toBeVisible();
        await newTab.close();

        // delete the account and verify the error message
        await enterprise.account.deleteAccount();
    });

    test('Create new account in Master without mandatory details', async () => {

        await enterprise.rightPanel.togglePanel.clickAccountMenuFromTogglePanel();
        await enterprise.account.saveButton.click();
        await FlexTestUtil.expect(await enterprise.account.accountErrorHeader).toHaveText('The following mandatory fields have not been set:');
        await FlexTestUtil.expect(await enterprise.account.accountErrorField).toHaveText('Name');
    });

    test.afterEach(async ({request}) => {

        await AccountProxy.clearAccountData(request, accountName, constants.accounts.master);
    })

    test.afterAll(async () => {

        await browserObject.browserContext.close();
    });
});
