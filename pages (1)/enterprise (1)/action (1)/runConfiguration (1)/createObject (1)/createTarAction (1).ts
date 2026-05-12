import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: Create TAR PLUGIN_TYPE: Create Object*/
export class CreateTarAction extends ActionBase {

    private readonly _fileProcessorResourceInput: Locator;
    private readonly _fileProcessorResourceInputValue: Locator;
    private readonly _targetResourceInput: Locator;
    private readonly _targetResourceInputValue: Locator;
    private readonly _fileNamePrefixInput: Locator;
    private readonly _fileNamePrefixInputValue: Locator;
    private readonly _batchSizeInput: Locator;
    private readonly _batchSizeInputValue: Locator;

    get fileProcessorResourceInputValue(): FlexLocator {
        return this._fileProcessorResourceInputValue;
    }

    get targetResourceInputValue(): FlexLocator {
        return this._targetResourceInputValue;
    }

    get fileNamePrefixInputValue(): FlexLocator {
        return this._fileNamePrefixInputValue;
    }

    get batchSizeInputValue(): FlexLocator {
        return this._batchSizeInputValue;
    }
    
    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3217
        super(page);
        this._fileProcessorResourceInput = this.page.getByTestId('tar-action-configuration:execution-resource[0]');
        this._fileProcessorResourceInputValue = this.page.locator("//td[contains(@class,'execution-resource variable_value')]//a");
        this._targetResourceInput = this.page.getByTestId('tar-action-configuration:target-resource[1]:folder-resource[0]');
        this._targetResourceInputValue = this.page.locator("//td[contains(@class,'folder-resource variable_value')]//a");
        this._fileNamePrefixInput = this.page.getByTestId('tar-action-configuration:target-resource:filename-prefix');
        this._fileNamePrefixInputValue = this.page.locator("//span[text()='playwright']");
        this._batchSizeInput = this.page.getByTestId('tar-action-configuration:target-resource:batch-size');
        this._batchSizeInputValue = this.page.locator("//td[contains(@class,'batch-size variable_value')]//span");
    }

    async editTarConfig(transcodeResource: string, folderResource: string, fileNamePrefix: string, batchSize: number) {

        await this._fileProcessorResourceInput.selectOption(transcodeResource);
        await this._targetResourceInput.selectOption(folderResource);
        await this.enterText(this._fileNamePrefixInput, fileNamePrefix);
        await this.enterText(this._batchSizeInput, `${batchSize}`);
        await this.saveButton.click();
        await this.expandAll.click();
    }
}
