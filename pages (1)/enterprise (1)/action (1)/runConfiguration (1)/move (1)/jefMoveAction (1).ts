import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase'
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: Move (JEF) PLUGIN_TYPE: Move*/
export class JefMoveAction extends ActionBase {

    private readonly _fileProcessorResourceInput: Locator;
    private readonly _fileProcessorResourceValue: Locator;
    private readonly _storageResourceInput: Locator;
    private readonly _storageResourceValue: Locator;

    get fileProcessorResourceValue(): FlexLocator{

        return this._fileProcessorResourceValue;
    }

    get storageResourceValue(): FlexLocator{

        return this._storageResourceValue;
    }
  
    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3192
        super(page);
        this._fileProcessorResourceInput = this.page.getByTestId('move-action-configuration:execution-resource[0]');
        this._fileProcessorResourceValue = this.page.locator("//td[contains(@class,'execution-resource variable_value')]//a");
        this._storageResourceInput = this.page.getByTestId('move-action-configuration:target-resource[1]:target[0]:storage-resource[0]');
        this._storageResourceValue = this.page.locator("//td[contains(@class,'storage-resource variable_value')]//a");
    }

    async editJefMoveConfig(fileProcessorResource: string, storageResource: string) {

        await this._fileProcessorResourceInput.selectOption(fileProcessorResource);
        await this._storageResourceInput.selectOption(storageResource);
        await this.saveButton.click();
        await this.expandAll.click();
    }
}
