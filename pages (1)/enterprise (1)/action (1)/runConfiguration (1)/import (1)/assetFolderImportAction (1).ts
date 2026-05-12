import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: Asset Folder Import PLUGIN_TYPE: Import*/
export class AssetFolderImportAction extends ActionBase {

    private readonly _sourceVFSLocation: Locator;
    private readonly _protocol: Locator;
    private readonly _hostName: Locator;
    private readonly _path: Locator;
    private readonly _key: Locator;
    private readonly _secret: Locator;
    private readonly _bucket: Locator;
    private readonly _protocolValue: Locator;
    private readonly _hostNameValue: Locator;
    private readonly _pathValue: Locator;
    private readonly _bucketValue: Locator;

    get protocolValue(): FlexLocator {
        return this._protocolValue;
    }

    get hostNameValue(): FlexLocator {
        return this._hostNameValue;
    }

    get pathValue(): FlexLocator {
        return this._pathValue;
    }

    get bucketValue(): FlexLocator {
        return this._bucketValue;
    }

    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3092
        // Created a ticket to remove index from data e2e https://dalet.atlassian.net/browse/FA-3192
        super(page);
        this._sourceVFSLocation = this.page.locator('//tr[contains(@name,\'source-vfs-location[0]\')]//child::a[@title=\'Add a new item (will save current edit)\']');
        this._protocol = this.page.locator('//select[@name=\'____mio_field____asset-import-command:source-folder[0]:source-vfs-location[0]:protocol[0]\']');
        this._hostName = this.page.locator('//input[@name="____mio_field____asset-import-command:source-folder[0]:source-vfs-location[0]:hostname[1]"]');
        this._path = this.page.locator('//input[@name="____mio_field____asset-import-command:source-folder[0]:source-vfs-location[0]:path[4]"]');
        this._key = this.page.locator('//input[@name="____mio_field____asset-import-command:source-folder[0]:source-vfs-location[0]:key[7]"]');
        this._secret = this.page.locator('//input[@name="____mio_field____asset-import-command:source-folder[0]:source-vfs-location[0]:secret[8]"]');
        this._bucket = this.page.locator('//input[@name="____mio_field____asset-import-command:source-folder[0]:source-vfs-location[0]:bucket[10]"]');
        this._protocolValue = this.page.locator('//tr[contains(@name,\'source-vfs-location[0]\')]//child::td[contains(@class,"protocol variable_value")]');
        this._hostNameValue = this.page.locator('//tr[contains(@name,\'source-vfs-location[0]\')]//child::td[contains(@class,"hostname variable_value")]');
        this._pathValue = this.page.locator('//tr[contains(@name,\'source-vfs-location[0]\')]//child::td[contains(@class,"path variable_value")]');
        this._bucketValue = this.page.locator('//tr[contains(@name,\'source-vfs-location[0]\')]//child::td[contains(@class,"bucket variable_value")]');
    }

    async editAssetFolderImportConfig(protocol: string, hostName: string, path: string, key: string, secret: string, bucket: string) {

        await this._sourceVFSLocation.click();
        await this._protocol.selectOption(protocol);
        await this.enterText(this._hostName, hostName);
        await this.enterText(this._path, path);
        await this.enterText(this._key, key);
        await this.enterText(this._secret, secret);
        await this.enterText(this._bucket, bucket);
        await this.saveButton.click();
        await this.expandAll.click();
    }
}
