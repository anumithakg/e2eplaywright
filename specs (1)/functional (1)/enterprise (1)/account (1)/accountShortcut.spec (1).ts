import {test} from '@playwright/test';
import {BrowserContext, Page} from 'playwright-core';
import {Enterprise} from '../../../../pages/enterprise/enterprise';
import {BrowserUtil} from '../../../../pages/util/browserUtil';
import {FlexTestUtil} from 'flex-basepage';
import {constants} from '../../../../setup/enterprise/data/constants';
import {AccountProxy} from '../../../../setup/enterprise/account';

let enterprise: Enterprise;
let browserObject: {
    browserContext: BrowserContext,
    page: Page
};
let accountName: string;

test.beforeEach(async ({browser}) => {
    accountName = 'playwrightautomationaccount' + new Date().getTime();
    browserObject = await BrowserUtil.startBrowserForEnterprise(browser, constants.accounts.master);
    enterprise = new Enterprise(browserObject.page);
    await enterprise.rightPanel.togglePanel.clickAccountMenuFromTogglePanel();
    await enterprise.account.createNewAccount(accountName);
})

test.describe('Add/Remove account shortcut', () => {

    test('[FA-3150] - Verify user should be able to add/remove account using shortcut icon', async () => {

        await enterprise.rightPanel.shortcutPanel.shortcutDropdown.click();
        await enterprise.account.addToShortcutPanel();
        await FlexTestUtil.expect(await enterprise.rightPanel.shortcutPanel.getShortcutItem(accountName)).toEqual(accountName);
        await enterprise.account.historyTab.click();
        await FlexTestUtil.expect(await enterprise.account.getRecentHistory()).toEqual(`masteruser masteruser added a shortcut to the account ${accountName}`);

        await enterprise.account.removeFromShortcutPanel();
        await FlexTestUtil.expect(await enterprise.rightPanel.shortcutPanel.emptyShortcutTable).toBeVisible();
        await enterprise.account.historyTab.click();
        await FlexTestUtil.expect(await enterprise.account.getRecentHistory()).toEqual(`masteruser masteruser removed a shortcut to the account ${accountName}`);
    });

    test('[FA-3150] - Verify user should be able to add account using shortcut icon and remove account using delete option from shortcut table', async () => {

        await enterprise.rightPanel.shortcutPanel.shortcutDropdown.click();
        await enterprise.account.addToShortcutPanel();
        await FlexTestUtil.expect(await enterprise.rightPanel.shortcutPanel.getShortcutItem(accountName)).toEqual(accountName);
        await enterprise.account.historyTab.click();
        await FlexTestUtil.expect(await enterprise.account.getRecentHistory()).toEqual(`masteruser masteruser added a shortcut to the account ${accountName}`);

        await enterprise.rightPanel.shortcutPanel.removeFromShortcutPanel();
        await FlexTestUtil.expect(await enterprise.rightPanel.shortcutPanel.emptyShortcutTable).toBeVisible();
        await enterprise.account.historyTab.click();
        await FlexTestUtil.expect(await enterprise.account.getRecentHistory()).toEqual(`masteruser masteruser removed a shortcut to the account ${accountName}`);
    });

    test.afterEach(async ({request}) => {

        await AccountProxy.clearAccountData(request, accountName, constants.accounts.master);
        await browserObject.browserContext.close();
    })
});
