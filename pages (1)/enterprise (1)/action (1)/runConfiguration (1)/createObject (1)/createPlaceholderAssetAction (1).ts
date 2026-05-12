import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: Create Placeholder Asset PLUGIN_TYPE: Create Object*/
export class CreatePlaceholderAsset extends ActionBase {

    private readonly _objectNameInput: Locator;
    private readonly _objectNameInputValue: Locator;
    private readonly _assetOriginInput: Locator;
    private readonly _assetOriginInputValue: Locator;

    get objectNameInputValue(): FlexLocator {
        return this._objectNameInputValue;
    }

    get assetOriginInputValue(): FlexLocator {
        return this._assetOriginInputValue;
    }
    
    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3217
        super(page);
        this._objectNameInput = this.page.locator("//input[@data-e2e='create-vfs-placeholder-asset:name']");
        this._objectNameInputValue = this.page.locator("//td[contains(@class,'name variable_value')]//span");
        this._assetOriginInput = this.page.locator("//select[@data-e2e='create-vfs-placeholder-asset:asset-origin']");
        this._assetOriginInputValue = this.page.locator("//td[contains(@class,'asset-origin variable_value')]//span");
    }

    async ediCreatePlaceholderConfig(objectName: string, assetOrigin: string) {
       
        await this.enterText(this._objectNameInput, objectName);
        await this._assetOriginInput.selectOption(assetOrigin);
        await this.saveButton.click();
        await this.expandAll.click();
    }
}
