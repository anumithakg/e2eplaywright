import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: Import Camera Card PLUGIN_TYPE: Import*/
export class ImportCameraCardAction extends ActionBase {

    private readonly _sourceResource: Locator;
    private readonly _subFolders: Locator;
    private readonly _folderName: Locator;
    private readonly _title: Locator;
    private readonly _sourceResourceValue: Locator;
    private readonly _subFoldersValue: Locator;
    private readonly _folderNameValue: Locator;
    private readonly _titleValue: Locator;

    get sourceResourceValue(): FlexLocator {
        return this._sourceResourceValue;
    }

    get subFoldersValue(): FlexLocator {
        return this._subFoldersValue;
    }

    get folderNameValue(): FlexLocator {
        return this._folderNameValue;
    }

    get titleValue(): FlexLocator {
        return this._titleValue;
    }

    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3092
        // Created a ticket to remove index from data e2e https://dalet.atlassian.net/browse/FA-3192
        super(page);
        this._sourceResource = this.page.locator('//select[@name=\'____mio_field____camera-card-import-action-configuration:source-file[0]:source[0]:source-storage-resource[0]\']');
        this._subFolders = this.page.locator('//input[@name=\'____mio_field____camera-card-import-action-configuration:source-file[0]:source[0]:sub-folders[1]\']');
        this._title = this.page.locator('//input[@tabindex=\'5\']');
        this._folderName = this.page.locator('//input[@tabindex=\'13\']');
        this._sourceResourceValue = this.page.locator('//td[contains(@class,"source-storage-resource variable_value")]');
        this._subFoldersValue = this.page.locator('//td[contains(@class,"sub-folders variable_value")]');
        this._titleValue = this.page.locator('//td[contains(@class,"title variable_value")]');
        this._folderNameValue = this.page.locator('//td[contains(@class,"folder-name variable_value")]');
    }

    async editImportCameraCardConfig(sourceResource: string, subFolders: string, title: string, folderName: string) {

        await this._sourceResource.selectOption(sourceResource);
        await this.enterText(this._subFolders, subFolders);
        await this.enterText(this._title, title);
        await this.enterText(this._folderName, folderName);
        await this.saveButton.click();
        await this.expandAll.click();
    }
}
