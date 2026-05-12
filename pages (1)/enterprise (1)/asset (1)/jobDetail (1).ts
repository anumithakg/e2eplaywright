import {Locator, Page} from 'playwright-core';
import {BasePageObject, FlexLocator, FlexTestUtil} from 'flex-basepage';

export class JobDetail extends BasePageObject {

    private readonly _historyTab: Locator;
    private readonly _assetView: Locator;

    get assetView(): FlexLocator {
        return this._assetView;
    }

    get historyTab(): FlexLocator {
        return this._historyTab;
    }

    constructor(page: Page) {

        super(page);
        this._historyTab = this.page.getByTestId("history_subview_tab");
        this._assetView = this.page.getByTestId("asset_view_link");
    }

    async clickAssetViewButton() {
        await this._assetView.click();
    }

    async clickHistoryTab() {
        await this._historyTab.click();
    }

    async verifyHistory(jobIdentifier: string) {
        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3088
        await FlexTestUtil.expect(await this.page.locator(`//div[contains(text(),"${jobIdentifier}")]`)).toHaveCount(1);
    }

}
