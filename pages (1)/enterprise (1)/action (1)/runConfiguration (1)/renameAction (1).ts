import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../actionBase'

/** PLUGIN: Asset Rename, PLUGIN_TYPE: Rename **/
export class RenameAction extends ActionBase {

    private readonly _fileNameInput: Locator;
    private readonly _assetNameInput: Locator;
    private readonly _expandFileTabIcon: Locator;
    private readonly _expandAssetTabIcon: Locator;
    private readonly _fileNameInputValue: Locator;
    private readonly _assetNameInputValue: Locator;

    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3217
        super(page);
        this._expandFileTabIcon = this.page.getByTestId('asset-rename:file');
        this._fileNameInput = this.page.getByTestId('asset-rename:file:file-name');
        this._fileNameInputValue = this.page.locator('//span[normalize-space()=\'playwright rename filename\']');
        this._expandAssetTabIcon = this.page.getByTestId('asset-rename:asset');
        this._assetNameInput = this.page.getByTestId('asset-rename:asset:asset-name');
        this._assetNameInputValue = this.page.locator('//span[normalize-space()=\'playwright rename assetname\']');
    }

    async editRenameActionConfiguration(fileNameInput: string, assetNameInput: string) {

        await this._expandFileTabIcon.click();
        await this._expandAssetTabIcon.click();
        await this.enterText(this._fileNameInput, fileNameInput);
        await this.enterText(this._assetNameInput, assetNameInput);
        await this.saveButton.click();
        await this.expandAll.click();
    }

    async getFileNameInputValue() {
        return this._fileNameInputValue.textContent();
    }

    async getAssetNameInputValue() {
        return this._assetNameInputValue.textContent();
    }

}
