import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: Asset Import PLUGIN_TYPE: Import*/
export class AssetImportAction extends ActionBase {

    private readonly _expandSourceFile: Locator;
    private readonly _expandSourceStorageResource: Locator;
    private readonly _sourceResources: Locator;
    private readonly _sourcePath: Locator;
    private readonly _aliasSourceResource: Locator;
    private readonly _originalFileName: Locator;
    private readonly _title: Locator;
    private readonly _description: Locator;
    private readonly _assetOrigin: Locator;
    private readonly _expandVariant: Locator;
    private readonly _importVariant: Locator;
    private readonly _expandMetadata: Locator;
    private readonly _expandMetadataDefinition: Locator;
    private readonly _selectMetadataDefinition: Locator;
    private readonly _sourceResourcesValue: Locator;
    private readonly _sourcePathValue: Locator;
    private readonly _aliasSourceResourceValue: Locator;
    private readonly _originalFileNameValue: Locator;
    private readonly _titleValue: Locator;
    private readonly _descriptionValue: Locator;
    private readonly _assetOriginValue: Locator;
    private readonly _importVariantValue: Locator;
    private readonly _selectMetadataDefinitionValue: Locator;

    get sourceResourcesValue(): FlexLocator {
        return this._sourceResourcesValue;
    }

    get sourcePathValue(): FlexLocator {
        return this._sourcePathValue;
    }

    get aliasSourceResourceValue(): FlexLocator {
        return this._aliasSourceResourceValue;
    }

    get originalFileNameValue(): FlexLocator {
        return this._originalFileNameValue;
    }

    get titleValue(): FlexLocator {
        return this._titleValue;
    }

    get descriptionValue(): FlexLocator {
        return this._descriptionValue;
    }

    get assetOriginValue(): FlexLocator {
        return this._assetOriginValue;
    }

    get importVariantValue(): FlexLocator {
        return this._importVariantValue;
    }

    get selectMetadataDefinitionValue(): FlexLocator {
        return this._selectMetadataDefinitionValue;
    }

    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3092
        // Created a ticket to remove index from data e2e https://dalet.atlassian.net/browse/FA-3192
        super(page);
        this._expandSourceFile = this.page.locator('//tr[contains(@name,\'asset-import-command:source-file[0]\')]//child::a[@title=\'Add a new item (will save current edit)\']');
        this._expandSourceStorageResource = this.page.locator('//tr[contains(@name,\'asset-import-command:source-file[0]:source[0]:source-storage-resource[0]\')]//child::a[@title=\'Add a new item (will save current edit)\']');
        this._sourceResources = this.page.getByTestId('asset-import-command:source-file[0]:source[0]:source-storage-resource[0]:storage-resource[0]');
        this._sourcePath = this.page.locator('//input[@name="____mio_field____asset-import-command:source-file[0]:source[0]:source-storage-resource[0]:sub-path[1]"]');
        this._aliasSourceResource = this.page.getByTestId('asset-import-command:source-file[0]:source[0]:alias-mapping-resource[1]');
        this._originalFileName = this.page.locator('//input[@name="____mio_field____asset-import-command:source-file[0]:original-filename[1]"]');
        this._title = this.page.locator('//input[@name="____mio_field____asset-import-command:asset-details[1]:title[0]"]');
        this._description = this.page.locator('//input[@name="____mio_field____asset-import-command:asset-details[1]:description[1]"]');
        this._assetOrigin = this.page.locator('//tr[@name="asset-import-command:asset-details[1]:asset-origin[2]"]//child::select');
        this._expandVariant = this.page.locator('//tr[@name=\'asset-import-command:variant-and-metadata-definition[0]\']//child::a[@title=\'Add a new item (will save current edit)\']');
        this._importVariant = this.page.locator('//input[@name="____mio_field____asset-import-command:variant-and-metadata-definition[2]:variant[0]"]');
        this._expandMetadata = this.page.locator('//tr[@name=\'asset-import-command:variant-and-metadata-definition[2]:metadata[0]\']//child::a[@title=\'Add a new item (will save current edit)\']');
        this._expandMetadataDefinition = this.page.locator('//tr[@name=\'asset-import-command:variant-and-metadata-definition[2]:metadata[1]:metadata-definition[0]\']//child::a[@title=\'Add a new item (will save current edit)\']');
        this._selectMetadataDefinition = this.page.getByTestId('asset-import-command:variant-and-metadata-definition[2]:metadata[1]:metadata-definition[0]');
        this._sourceResourcesValue = this.page.locator('//td[contains(@class,"storage-resource variable_value")]');
        this._sourcePathValue = this.page.locator('//td[contains(@class,"sub-path variable_value")]');
        this._aliasSourceResourceValue = this.page.locator('//td[contains(@class,"alias-mapping-resource variable_value")]');
        this._originalFileNameValue = this.page.locator('//td[contains(@class,"original-filename variable_value")]');
        this._titleValue = this.page.locator('//td[contains(@class,"title variable_value")]');
        this._descriptionValue = this.page.locator('//td[contains(@class,"description variable_value")]');
        this._assetOriginValue = this.page.locator('//td[contains(@class,"asset-origin variable_value")]');
        this._importVariantValue = this.page.locator('//td[contains(@class,"variant variable_value")]');
        this._selectMetadataDefinitionValue = this.page.locator('//td[contains(@class,"metadata-definition variable_value")]');
    }

    async editAssetImportConfig(storageName: string, PathName: string, aliasStorageName: string, originalFileName: string, titleName: string, descriptionName: string, assetOrigin: string, importVariant: string, selectMetadataDefinition: string) {

        await this._expandSourceFile.click();
        await this._expandSourceStorageResource.click();
        await this._sourceResources.selectOption(storageName);
        await this._sourcePath.fill(PathName);
        await this._aliasSourceResource.selectOption(aliasStorageName);
        await this.enterText(this._originalFileName, originalFileName);
        await this.enterText(this._title, titleName);
        await this.enterText(this._description, descriptionName);
        await this._assetOrigin.selectOption(assetOrigin);
        await this._expandVariant.click();
        await this.enterText(this._importVariant, importVariant);
        await this._expandMetadata.click();
        await this._expandMetadataDefinition.click();
        await this._selectMetadataDefinition.selectOption(selectMetadataDefinition);
        await this.saveButton.click();
        await this.expandAll.click();
    }
}
