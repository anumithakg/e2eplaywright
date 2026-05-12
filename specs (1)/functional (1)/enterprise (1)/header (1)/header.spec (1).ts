import {test} from '@playwright/test';
import {BrowserContext, Page} from 'playwright-core';
import {Enterprise} from '../../../../pages/enterprise/enterprise';
import {BrowserUtil} from '../../../../pages/util/browserUtil';
import {FlexTestUtil} from 'flex-basepage';
import {EnvVariableManager} from '../../../../pages/util/envVariableManager';

let enterprise: Enterprise;
let browserObject: { browserContext: BrowserContext, page: Page };


test.beforeAll(async ({browser}) => {

    browserObject = await BrowserUtil.startBrowserForEnterprise(browser);
    enterprise = new Enterprise(browserObject.page);
});

test.describe('Headers in enterprise home page', () => {
    const workSpaceName = EnvVariableManager.getLoginCredentials().username;

    test('[FA-3253]-Verify user able to view and locate all the header in enterprise home page', async () => {

        await enterprise.verifyElementPosition(browserObject.page, enterprise.header.daletHomePage.dateHomePageLogo, "left");

        await enterprise.verifyElementPosition(browserObject.page, enterprise.header.assetBasket.assetBasketHeader, "right");

        await enterprise.verifyElementPosition(browserObject.page, enterprise.header.advanced.advancedSearchOption, "right");

        await enterprise.header.advanced.advancedSearchOptionLink.click();

        await FlexTestUtil.expect(enterprise.header.bookmark.pinCurrentPageAsDefault).toBeVisible();

        await enterprise.verifyElementPosition(browserObject.page, enterprise.header.bookmark.bookMarkPin, "right");
        await FlexTestUtil.expect(enterprise.header.bookmark.pinCurrentPageAsDefault).toBeVisible();

        await enterprise.verifyElementPosition(browserObject.page, enterprise.header.userName.myInfo, "right");

        await enterprise.verifyElementPosition(browserObject.page, enterprise.header.dalet.daletLink, "right");

        await enterprise.verifyElementPosition(browserObject.page, enterprise.header.logout.logoutButton, "right");

        await enterprise.verifyElementPosition(browserObject.page, enterprise.header.workSpace.globalNavWorkspace, "right");
        await FlexTestUtil.expect(await enterprise.header.workSpace.workspaceName.textContent()).toEqual(workSpaceName);
    });

    test.afterAll(async () => {

        await browserObject.browserContext.close();
    });
});

