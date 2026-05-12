import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/** PLUGIN: Purge, PLUGIN_TYPE: Non-Asset Purge **/
export class NonAssetPurgeAction extends ActionBase {

    private readonly _sourceResourceItemPlusIcon: Locator;
    private readonly _sourceResourceInput: Locator;
    private readonly _itemNameInput: Locator;
    private readonly _sourceResourceInputValue: Locator;
    private readonly _itemNameInputValue: Locator;

    get sourceResourceInputValue(): FlexLocator{

        return this._sourceResourceInputValue;
     }

     get itemNameInputValue(): FlexLocator{

        return this._itemNameInputValue;
     }

    constructor(page: Page) {

        // TODO: selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3192
        super(page);
        this._sourceResourceItemPlusIcon = this.page.locator("img[src='./images/icons/small/plus.png']");
        this._sourceResourceInput = this.page.locator("select[name='____mio_field____non-asset-purge:source-resource-item[0]:source-resource[0]']");
        this._sourceResourceInputValue = this.page.locator("//td[@class='source-resource variable_value cell-width-33']//a[@id='object_link']");
        this._itemNameInput = this.page.locator("//input[@class='value']");
        this._itemNameInputValue = this.page.locator("//span[@class='value']");
    }

    async editNonAssetPurgeConfig(sourceResource: string, itemNameInput: string) {

        await this._sourceResourceItemPlusIcon.click();
        await this._sourceResourceInput.selectOption({label: sourceResource});
        await this.enterText(this._itemNameInput, itemNameInput);
        await this.saveButton.click();
        await this.expandAll.click();
    }
}
