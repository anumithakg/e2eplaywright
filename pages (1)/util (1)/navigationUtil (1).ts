import {Page} from 'playwright-core';
import {EnvVariableManager} from './envVariableManager';

export class NavigationUtil {

    static async navigateToEnterprise(page: Page, accountName?: string) {

        const baseURL = EnvVariableManager.getTestAccountURL(accountName);
        await page.goto(`${baseURL}/`);
    }

    static async navigateToFmp(page: Page) {

        await page.goto('/fmp/index');
    }

    static async navigateToMediaManagePage(page: Page, assetId: number) {

        await page.goto(`/fmp/manage/media/${assetId}`);
    }
}
