import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: DIVA Archive PLUGIN_TYPE: Archive*/
export class DivaArchiveAction extends ActionBase {

    private readonly _externalResourceInput: Locator;
    private readonly _objectNameInput: Locator;
    private readonly _objectCategoryInput: Locator;
    private readonly _sourceNameInput: Locator;
    private readonly _mediaNameInput: Locator;  
    private readonly _externalResourceInputValue: Locator;
    private readonly _objectNameInputValue: Locator;
    private readonly _sourceNameInputValue: Locator;
    private readonly _mediaNameInputValue: Locator;  
 
    get externalResourceInputValue(): FlexLocator {
        return this._externalResourceInputValue;
    }

    get objectNameInputValue(): FlexLocator {
        return this._objectNameInputValue;
    }

    get sourceNameInputValue(): FlexLocator {
        return this._sourceNameInputValue;
    }

    get mediaNameInputValue(): FlexLocator {
        return this._mediaNameInputValue;
    }
    
    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3217
        super(page);
        this._externalResourceInput = this.page.getByTestId('DIVA Archive:external-resource[0]');
        this._externalResourceInputValue = this.page.locator("//td[contains(@class,'external-resource variable_value')]//a");
        this._objectNameInput = this.page.getByTestId('DIVA Archive:archive-params:object-name');
        this._objectNameInputValue = this.page.locator("//td[contains(@class,'object-name variable_value')]//span");
        this._objectCategoryInput = this.page.getByTestId('DIVA Archive:archive-params:object-category');
        this._sourceNameInput = this.page.getByTestId('DIVA Archive:archive-params:object-category');
        this._sourceNameInputValue = this.page.locator("//span[text()='ftp']");
        this._mediaNameInput = this.page.getByTestId('DIVA Archive:archive-params:media-name');
        this._mediaNameInputValue = this.page.locator("//td[contains(@class,'media-name variable_value')]//span");
    }

    async editDivArchiveConfig(externalResource: string,objectName: string,objectCategory: string,sourceName: string,mediaName: string) {

        await this._externalResourceInput.selectOption(externalResource);
        await this._objectNameInput.fill(objectName);
        await this._objectCategoryInput.fill(objectCategory);
        await this._sourceNameInput.fill(sourceName);
        await this._mediaNameInput.fill(mediaName);
        await this.saveButton.click();
        await this.expandAll.click();
    }
}
