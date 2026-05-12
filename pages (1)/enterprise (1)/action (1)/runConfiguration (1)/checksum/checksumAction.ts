import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase'
import { FlexLocator } from 'flex-basepage';

/** PLUGIN: Checksum, PLUGIN_TYPE: Checksum **/
export class Checksum extends ActionBase {

    private readonly _fileProcessorResourceInput: Locator;
    private readonly _algorithmInput: Locator;
    private readonly _fileProcessorResourceValue: Locator;
    private readonly _algorithmValue: Locator;

    get fileProcessorResourceValue(): FlexLocator {
        return this._fileProcessorResourceValue;
    }

    get algorithmValue(): FlexLocator {
        return this._algorithmValue;
    }
 
    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3220
        super(page);
        this._fileProcessorResourceInput = this.page.getByTestId('checksum-action-configuration:execution-resource[0]');
        this._algorithmInput = this.page.getByTestId('checksum-action-configuration:algorithm');
        this._fileProcessorResourceValue = this.page.locator("td[class='execution-resource variable_value cell-width-33'] span[class='value']");
        this._algorithmValue = this.page.locator("td[class='algorithm variable_value cell-width-33'] span[class='value']");
    }

    async editChecksumActionConfig(fileProcessor: string, algorithm: string) {

        await this._fileProcessorResourceInput.selectOption(fileProcessor)
        await this._algorithmInput.selectOption(algorithm)
        await this.saveButton.click();
        await this.expandAll.click();
    }
}