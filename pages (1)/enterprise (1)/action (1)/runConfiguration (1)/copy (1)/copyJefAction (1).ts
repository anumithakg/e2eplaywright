import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: Copy (JEF) PLUGIN_TYPE: Copy*/
export class CopyJefAction extends ActionBase {

    private readonly _referenceNameInConfiguration: Locator;
    private readonly _fileProcessorResource: Locator;
    private readonly _targetResource: Locator;
    private readonly _subPath: Locator;
    private readonly _referenceNameValue: Locator;
    private readonly _fileProcessorResourceValue: Locator;
    private readonly _targetResourceValue: Locator;
    private readonly _subPathValue: Locator;

    get referenceNameValue(): FlexLocator {
        return this._referenceNameValue;
    }

    get fileProcessorResourceValue(): FlexLocator {
        return this._fileProcessorResourceValue;
    }

    get subPathValue(): FlexLocator {
        return this._subPathValue;
    }

    get targetResourceValue(): FlexLocator {
        return this._targetResourceValue;
    }
    
    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3092
        super(page);
        this._referenceNameInConfiguration = this.page.locator('//input[@name="____mio_field____vfs-copy:reference-name[2]" or @name="____mio_field____copy-action-configuration:target-resource[1]:reference-name[2]"]');
        this._fileProcessorResource = this.page.locator('//select[@name="____mio_field____copy-action-configuration:execution-resource[0]"]');
        this._targetResource = this.page.locator('//select[@name="____mio_field____copy-action-configuration:target-resource[1]:target[0]:storage-resource[0]"]');
        this._subPath = this.page.locator('//input[@name="____mio_field____copy-action-configuration:target-resource[1]:target[0]:sub-path[1]"]');
        this._referenceNameValue = this.page.locator('//td[contains(@class,"reference-name variable_value")]');
        this._fileProcessorResourceValue = this.page.locator('//td[contains(@class,"execution-resource variable_value")]');
        this._targetResourceValue = this.page.locator('//td[contains(@class,"storage-resource variable_value")]');
        this._subPathValue = this.page.locator('//td[contains(@class,"sub-path variable_value cell")]');
    }

    async editCopyJefConfig(fileProcessorResource: string, targetResource: string, subPath: string, referenceNameInConfiguration: string) {

        // add folder resource
        await this._fileProcessorResource.selectOption(fileProcessorResource);

        // add target resource
        await this._targetResource.selectOption(targetResource);

        // add sub path name
        await this._subPath.fill(subPath);

        // add reference name
        await this._referenceNameInConfiguration.fill(referenceNameInConfiguration);

        await this.saveButton.click();
        await this.expandAll.click();
    }
}
