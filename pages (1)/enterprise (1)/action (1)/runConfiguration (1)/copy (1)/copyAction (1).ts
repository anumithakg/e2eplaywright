import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: Copy PLUGIN_TYPE: Copy*/
export class CopyAction extends ActionBase {

    private readonly _folderResourceInConfiguration: Locator;
    private readonly _referenceNameInConfiguration: Locator;
    private readonly _folderResourceValue: Locator;
    private readonly _referenceNameValue: Locator;

    get referenceNameValue(): FlexLocator {
        return this._referenceNameValue;
    }

    get folderResourceValue(): FlexLocator {
        return this._folderResourceValue;
    }
    
    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3092
        super(page);
        this._folderResourceInConfiguration = this.page.locator('//select[@name=\'____mio_field____vfs-copy:folder-resource[0]\']');
        this._referenceNameInConfiguration = this.page.locator('//input[@name="____mio_field____vfs-copy:reference-name[2]" or @name="____mio_field____copy-action-configuration:target-resource[1]:reference-name[2]"]');
        this._folderResourceValue = this.page.locator('//td[contains(@class,"folder-resource variable_value")]');
        this._referenceNameValue = this.page.locator('//td[contains(@class,"reference-name variable_value")]');
    }

    async editCopyConfig(folderResourceInConfiguration: string, referenceNameInConfiguration: string) {

        // add folder resource
        await this._folderResourceInConfiguration.selectOption(folderResourceInConfiguration);
        // add reference name
        await this._referenceNameInConfiguration.fill(referenceNameInConfiguration);

        await this.saveButton.click();
        await this.expandAll.click();
    }
}
