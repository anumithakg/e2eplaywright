import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: delete PLUGIN_TYPE: delete*/
export class DeleteAction extends ActionBase {

    private readonly _folderResource: Locator;
    private readonly _addFolderResource: Locator;
    private readonly _addVfsLocation: Locator;
    private readonly _addVfsLocationProtocol: Locator;
    private readonly _addVfsLocationHostName: Locator;
    private readonly _addVfsLocationPath: Locator;
    private readonly _addVfsLocationBucket: Locator;
    private readonly _folderResourceValue: Locator;
    private readonly _addVfsLocationProtocolValue: Locator;
    private readonly _addVfsLocationHostNameValue: Locator;
    private readonly _addVfsLocationPathValue: Locator;
    private readonly _addVfsLocationBucketValue: Locator;


    get folderResourceValue(): FlexLocator {
        return this._folderResourceValue;
    }

    get vfsLocationProtocolValue(): FlexLocator {
        return this._addVfsLocationProtocolValue;
    }

    get hostNameValue(): FlexLocator {
        return this._addVfsLocationHostNameValue;
    }

    get pathValue(): FlexLocator {
        return this._addVfsLocationPathValue;
    }

    get bucketValue(): FlexLocator {
        return this._addVfsLocationBucketValue;
    }

    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3220
        super(page);
        this._addFolderResource = this.page.locator('//a[@data-e2e=\'vfs delete:folder-resource\']//img');
        this._folderResource = this.page.getByTestId('vfs delete:folder-resource[0]');
        this._addVfsLocation = this.page.locator('//img[@src=\'./images/icons/small/plus.png\']');
        this._addVfsLocationProtocol = this.page.getByTestId('vfs delete:vfs-location:protocol');
        this._addVfsLocationHostName = this.page.getByTestId('vfs delete:vfs-location:hostname');
        this._addVfsLocationPath = this.page.getByTestId('vfs delete:vfs-location:path');
        this._addVfsLocationBucket = this.page.getByTestId('vfs delete:vfs-location:bucket');
        this._folderResourceValue = this.page.locator('//td[@class=\'folder-resource variable_value cell-width-33\']//a[@id=\'object_link\']');
        this._addVfsLocationProtocolValue = this.page.locator('//span[normalize-space()=\'S3\']');
        this._addVfsLocationHostNameValue = this.page.locator('//span[normalize-space()=\'s3.amazonaws.com\']');
        this._addVfsLocationPathValue = this.page.locator('//span[normalize-space()=\'/dineshkanna/A\']');
        this._addVfsLocationBucketValue = this.page.locator('//span[normalize-space()=\'flex-qa3\']');

    }

    async editDeleteConfig(folderResource: string, vfsLocationProtocol: string, hostName: string, path: string, bucket: string) {

        await this._addFolderResource.click();
        await this._folderResource.selectOption(folderResource);
        await this._addVfsLocation.click();
        await this._addVfsLocationProtocol.selectOption(vfsLocationProtocol);
        await this._addVfsLocationHostName.fill(hostName);
        await this._addVfsLocationPath.fill(path);
        await this._addVfsLocationBucket.fill(bucket);
        await this.saveButton.click();
        await this.expandAll.click();

    }
}