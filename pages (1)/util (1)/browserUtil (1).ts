import {Login} from '../login/login';
import {Browser, BrowserContext, Page} from 'playwright-core';
import {NavigationUtil} from '../../pages/util/navigationUtil';

export class BrowserUtil {

    static async startBrowserForEnterprise(browser: Browser, accountName?: string): Promise<{ browserContext: BrowserContext, page: Page }> {

        let browserContext = await browser.newContext();
        let page = await browserContext.newPage();
        let login = new Login(page);
        await NavigationUtil.navigateToEnterprise(page, accountName);
        await login.doLogin(accountName);
        return {browserContext, page};
    }

    static async startBrowserForFmp(browser: Browser, accountName?: string): Promise<{ browserContext: BrowserContext, page: Page }> {

        let browserContext = await browser.newContext();
        let page = await browserContext.newPage();
        let login = new Login(page);
        await NavigationUtil.navigateToFmp(page);
        await login.doLogin(accountName);
        return {browserContext, page};
    }

    static async startBrowserForFmpVideoManage(browser: Browser, assetId: number): Promise<{ browserContext: BrowserContext, page: Page }> {

        let browserContext = await browser.newContext();
        let page = await browserContext.newPage();
        let login = new Login(page);
        await NavigationUtil.navigateToMediaManagePage(page, assetId);
        await login.doLogin();
        return { browserContext, page };
    }

    static async getNewTab(browserContext: BrowserContext): Promise<Page> {

        return browserContext.waitForEvent('page');
    }
}
