import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: Import Edit PLUGIN_TYPE: Import*/
export class ImportEditAction extends ActionBase {

    private readonly _sourceResources: Locator;
    private readonly _subFolder: Locator;
    private readonly _fileName: Locator;
    private readonly _title: Locator;
    private readonly _importEditDescription: Locator;
    private readonly _sourceResourcesValue: Locator;
    private readonly _subFolderValue: Locator;
    private readonly _fileNameValue: Locator;
    private readonly _titleValue: Locator;
    private readonly _importEditDescriptionValue: Locator;

    get sourceResourcesValue(): FlexLocator {
        return this._sourceResourcesValue;
    }

    get subFolderValue(): FlexLocator {
        return this._subFolderValue;
    }

    get fileNameValue(): FlexLocator {
        return this._fileNameValue;
    }

    get titleValue(): FlexLocator {
        return this._titleValue;
    }

    get importEditDescriptionValue(): FlexLocator {
        return this._importEditDescriptionValue;
    }

    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3092
        // Created a ticket to remove index from data e2e https://dalet.atlassian.net/browse/FA-3192
        super(page);
        this._sourceResources = this.page.getByTestId('edit-import-action-configuration:source-file[0]:source[0]:source-storage-resource[0]');
        this._subFolder = this.page.locator('//input[@name="____mio_field____edit-import-action-configuration:source-file[0]:source[0]:sub-folders[1]"]');
        this._fileName = this.page.locator('//input[@name="____mio_field____edit-import-action-configuration:source-file[0]:source[0]:filename[2]"]');
        this._title = this.page.locator('//input[@name="____mio_field____edit-import-action-configuration:source-file[0]:asset-details[1]:title[0]"]');
        this._importEditDescription = this.page.locator('//input[@name="____mio_field____edit-import-action-configuration:source-file[0]:asset-details[1]:description[1]"]');
        this._sourceResourcesValue = this.page.locator('//tr[contains(@name,"source-file[0]")]//child::td[contains(@class,"source-storage-resource variable_value")]');
        this._subFolderValue = this.page.locator('//tr[contains(@name,"source-file[0]")]//child::td[contains(@class,"sub-folders variable_value")]');
        this._fileNameValue = this.page.locator('//tr[contains(@name,"source-file[0]")]//child::td[contains(@class,"filename variable_value")]');
        this._titleValue = this.page.locator('//tr[contains(@name,"source-file[0]")]//child::td[contains(@class,"title variable_value")]');
        this._importEditDescriptionValue = this.page.locator('//tr[contains(@name,"source-file[0]")]//child::td[contains(@class,"description variable_value")]');
    }

    async editImportEditConfig(sourceResources: string, subFolder: string, fileName: string, title: string, importEditDescription: string) {

        await this._sourceResources.selectOption(sourceResources);
        await this.enterText(this._subFolder, subFolder);
        await this.enterText(this._fileName, fileName);
        await this.enterText(this._title, title);
        await this.enterText(this._importEditDescription, importEditDescription);
        await this.saveButton.click();
        await this.expandAll.click();
    }
}
