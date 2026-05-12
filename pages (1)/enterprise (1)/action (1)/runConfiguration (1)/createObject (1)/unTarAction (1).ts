import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: Un-Tar PLUGIN_TYPE: Create Object*/
export class UnTarAction extends ActionBase {

    private readonly _fileProcessorResourceInput: Locator;
    private readonly _fileProcessorResourceInputValue: Locator;
    private readonly _targetResourceInput: Locator;
    private readonly _targetResourceInputValue: Locator;
    private readonly _folderNameInput: Locator;
    private readonly _folderNameInputValue: Locator;
    private readonly _startIndexInput: Locator;
    private readonly _startIndexInputValue: Locator;

    get fileProcessorResourceInputValue(): FlexLocator {
        return this._fileProcessorResourceInputValue;
    }

    get targetResourceInputValue(): FlexLocator {
        return this._targetResourceInputValue;
    }

    get folderNameInputValue(): FlexLocator {
        return this._folderNameInputValue;
    }

    get startIndexInputValue(): FlexLocator {
        return this._startIndexInputValue;
    }
    
    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3217
        super(page);
        this._fileProcessorResourceInput = this.page.getByTestId('un-tar-action-configuration:execution-resource[0]');
        this._fileProcessorResourceInputValue = this.page.locator("//td[contains(@class,'execution-resource variable_value')]//a");
        this._targetResourceInput = this.page.getByTestId('un-tar-action-configuration:target-resource[1]:folder-resource[0]');
        this._targetResourceInputValue = this.page.locator("//td[contains(@class,'folder-resource variable_value')]//a");
        this._folderNameInput = this.page.getByTestId('un-tar-action-configuration:target-resource:folder-name');
        this._folderNameInputValue = this.page.locator("//span[text()='UntarTest']");
        this._startIndexInput = this.page.getByTestId('un-tar-action-configuration:target-resource:start-index');
        this._startIndexInputValue = this.page.locator("//td[contains(@class,'start-index variable_value')]//span");
    }

    async editUnTarConfig(transcodeResource: string, folderResource: string, folderName: string, indexNumber: number) {

        await this._fileProcessorResourceInput.selectOption(transcodeResource);
        await this._targetResourceInput.selectOption(folderResource);
        await this.enterText(this._folderNameInput, folderName);
        await this.enterText(this._startIndexInput, `${indexNumber}`);
        await this.saveButton.click();
        await this.expandAll.click();
    }
}
