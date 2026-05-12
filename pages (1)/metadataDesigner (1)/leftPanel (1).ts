import {Locator, Page} from 'playwright-core';
import {BasePageObject, FlexLocator} from 'flex-basepage';

export class LeftPanel extends BasePageObject {

    private readonly _taxonomy: Locator;

    constructor(page: Page) {

        super(page);

        this._taxonomy = this.page.locator('//i[contains(@class,"taxonomy")]');
    }

    get taxonomy(): FlexLocator {
        return this._taxonomy;
    }
}
