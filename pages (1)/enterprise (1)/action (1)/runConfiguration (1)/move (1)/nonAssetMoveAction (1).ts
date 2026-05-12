import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase'
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: Non-Asset Move PLUGIN_TYPE: Move*/
export class NonAssetMoveAction extends ActionBase {

    private readonly _sourceResourceItemPlusIcon: Locator;
    private readonly _sourceResourceInput: Locator;
    private readonly _itemNameInput: Locator;
    private readonly _targetResourcePlusIcon: Locator;
    private readonly _targetResourceInput: Locator;
    private readonly _sourceResourceValue: Locator;
    private readonly _itemNameInputValue: Locator;
    private readonly _targetResourceValue: Locator;

    get targetResourceValue(){

        return this._targetResourceValue;
    }

    get itemNameValue(): FlexLocator{

        return this._itemNameInputValue;
    }

    get sourceResourceValue(): FlexLocator{

        return this._sourceResourceValue;
    }

    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3192
        super(page);
        this._sourceResourceItemPlusIcon = this.page.locator("tr[title='Click to collapse'] td[class='cell-width-3 nowrap left-border'] img");
        this._sourceResourceInput = this.page.getByTestId('non-asset-file-move:source-resource-item[0]:source-resource[0]');
        this._sourceResourceValue = this.page.locator("//td[contains(@class,'source-resource variable_value')]//a");
        this._itemNameInput = this.page.locator('input.value');
        this._itemNameInputValue = this.page.locator("//td[contains(@class,'source-item-name variable_value')]//span");
        this._targetResourcePlusIcon = this.page.locator("tr[name='non-asset-file-move:target[1]:target-resource[0]'] td[class='cell-width-3 nowrap left-border'] img");
        this._targetResourceInput = this.page.getByTestId('non-asset-file-move:target[1]:target-resource[0]');
        this._targetResourceValue = this.page.locator("//td[contains(@class,'target-resource variable_value')]//a");
    }
        
    async editNonAssetMoveConfig(sourceResource: string, itemName: string, targetResource: string) {

        await this._sourceResourceItemPlusIcon.click();
        await this._sourceResourceInput.selectOption(sourceResource);
        await this._itemNameInput.fill(itemName);     
        await this._targetResourcePlusIcon.click();
        await this._targetResourceInput.selectOption(targetResource);
        await this.saveButton.click();
        await this.expandAll.click();
    }
}
