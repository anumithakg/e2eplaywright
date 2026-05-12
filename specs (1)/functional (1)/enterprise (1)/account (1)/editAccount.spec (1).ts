import {test} from '@playwright/test';
import {BrowserContext, Page} from 'playwright-core';
import {Enterprise} from '../../../../pages/enterprise/enterprise';
import {BrowserUtil} from '../../../../pages/util/browserUtil';
import {FlexTestUtil} from 'flex-basepage';
import {constants} from '../../../../setup/enterprise/data/constants';
import {AccountProxy} from '../../../../setup/enterprise/account';

let enterprise: Enterprise;
let browserObject: { browserContext: BrowserContext, page: Page };
let accountName: string;

test.beforeEach(async ({browser}) => {

    accountName = 'playwrightautomationaccount' + new Date().getTime();
    browserObject = await BrowserUtil.startBrowserForEnterprise(browser, constants.accounts.master);
    enterprise = new Enterprise(browserObject.page);
    await enterprise.rightPanel.togglePanel.clickAccountMenuFromTogglePanel();
    await enterprise.account.createNewAccount(accountName);
})

test.describe('Edit Account in master', () => {

    test('[FA-3149] - Verify user should be able to Edit account details', async () => {

        const accountDescription = 'This is updated description';
        await enterprise.account.editAccount();
        await enterprise.account.enterText(enterprise.account.descriptionTextbox, accountDescription);
        await enterprise.account.saveAccountDetails();
        await FlexTestUtil.expect(await enterprise.account.descriptionValue.textContent()).toEqual(accountDescription);

        await enterprise.account.historyTab.click();
        await FlexTestUtil.expect(await enterprise.account.getRecentHistory()).toEqual(`masteruser masteruser modified the account ${accountName}`);
    });

    test('[FA-3149] - Verify user should be able to Edit account metadata', async () => {

        const limitValue: number = 100;
        await enterprise.account.editMetadataLimits(limitValue);
        await FlexTestUtil.expect(Number(await enterprise.account.metadataUsersLimitValue.textContent())).toEqual(limitValue);
        await FlexTestUtil.expect(Number(await enterprise.account.metadataActionsLimitValue.textContent())).toEqual(limitValue);
        await FlexTestUtil.expect(Number(await enterprise.account.metadataWorkflowLimitValue.textContent())).toEqual(limitValue);
        await FlexTestUtil.expect(Number(await enterprise.account.metadataSubaccountLimitValue.textContent())).toEqual(limitValue);
        await FlexTestUtil.expect(Number(await enterprise.account.metadataConcurrentJobLimitValue.textContent())).toEqual(limitValue);
        await FlexTestUtil.expect(Number(await enterprise.account.metadataConcurrentWorkflowLimitValue.textContent())).toEqual(limitValue);

        await enterprise.account.historyTab.click();
        await FlexTestUtil.expect(await enterprise.account.getRecentHistory()).toEqual(`masteruser masteruser modified the metadata for the account ${accountName}`);
    });

    test.afterEach(async ({request}) => {

        await AccountProxy.clearAccountData(request, accountName, constants.accounts.master);
        await browserObject.browserContext.close();
    })
});
