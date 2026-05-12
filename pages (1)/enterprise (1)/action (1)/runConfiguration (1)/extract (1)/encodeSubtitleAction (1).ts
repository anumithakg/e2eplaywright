import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: Encode Subtitle PLUGIN_TYPE: Extract*/
export class EncodeSubtitleAction extends ActionBase {

    private readonly _encodeFolderResource: Locator;
    private readonly _encodeFormat: Locator;
    private readonly _requireAssetCreation: Locator;
    private readonly _encodeReferenceName: Locator;
    private readonly _expandFolderMappings: Locator;
    private readonly _encodeBaseLocationProtocol: Locator;
    private readonly _baseLocationPath: Locator
    private readonly _encodeTargetLocationProtocol: Locator;
    private readonly _targetLocationPath: Locator
    private readonly _encodeFolderResourceValue: Locator;
    private readonly _encodeFormatValue: Locator;
    private readonly _requireAssetCreationValue: Locator;
    private readonly _encodeReferenceNameValue: Locator;
    private readonly _encodeBaseLocationProtocolValue: Locator;
    private readonly _baseLocationPathValue: Locator
    private readonly _encodeTargetLocationProtocolValue: Locator;
    private readonly _targetLocationPathValue: Locator

    get encodeFolderResourceValue(): FlexLocator {
        return this._encodeFolderResourceValue;
    }

    get encodeFormatValue(): FlexLocator {
        return this._encodeFormatValue;
    }

    get encodeReferenceNameValue(): FlexLocator {
        return this._encodeReferenceNameValue;
    }

    get encodeBaseLocationProtocolValue(): FlexLocator {
        return this._encodeBaseLocationProtocolValue;
    }

    get baseLocationPathValue(): FlexLocator {
        return this._baseLocationPathValue;
    }

    get encodeTargetLocationProtocolValue(): FlexLocator {
        return this._encodeTargetLocationProtocolValue;
    }

    get targetLocationPathValue(): FlexLocator {
        return this._targetLocationPathValue;
    }

    constructor(page: Page) {

        // Created a ticket to remove index from data e2e https://dalet.atlassian.net/browse/FA-3192
        super(page);
        this._encodeFolderResource = this.page.getByTestId('encode-subtitle-action-configuration:folder-resource[0]');
        this._encodeFormat = this.page.locator('//tr[@name="encode-subtitle-action-configuration:encode-format[1]"]//child::select');
        this._requireAssetCreation = this.page.getByTestId('____mio_field____encode-subtitle-action-configuration:require-asset-creation');
        this._encodeReferenceName = this.page.locator('//input[@name="____mio_field____encode-subtitle-action-configuration:reference-name[3]"]');
        this._expandFolderMappings = this.page.locator('//tr[@name="encode-subtitle-action-configuration:folder-mappings[0]"]//child::a[@title="Add a new item (will save current edit)"]');
        this._encodeBaseLocationProtocol = this.page.locator('//select[@name="____mio_field____encode-subtitle-action-configuration:folder-mappings[4]:asset-base-location[0]:protocol[0]"]');
        this._baseLocationPath = this.page.locator('//input[@name="____mio_field____encode-subtitle-action-configuration:folder-mappings[4]:asset-base-location[0]:path[4]"]');
        this._encodeTargetLocationProtocol = this.page.locator('//tr[@name="encode-subtitle-action-configuration:folder-mappings[4]:resource-target-location[1]:protocol[0]"]//child::select');
        this._targetLocationPath = this.page.locator('//input[@name="____mio_field____encode-subtitle-action-configuration:folder-mappings[4]:resource-target-location[1]:path[4]"]');
        this._encodeFolderResourceValue = this.page.locator('//td[contains(@class,"folder-resource variable_value")]');
        this._encodeFormatValue = this.page.locator('//td[contains(@class,"encode-format variable_value")]');
        this._requireAssetCreationValue = this.page.locator('//td[contains(@class,"require-asset-creation variable_value")]');
        this._encodeReferenceNameValue = this.page.locator('//td[contains(@class,"reference-name variable_value")]');
        this._encodeBaseLocationProtocolValue = this.page.locator('//tr[contains(@name,"encode-subtitle-action-configuration:folder-mappings[4]:asset-base-location[0]:protocol[0]")]').locator('//td[contains(@class,"protocol variable_value")]');
        this._baseLocationPathValue = this.page.locator('//tr[contains(@name,"encode-subtitle-action-configuration:folder-mappings[4]:asset-base-location[0]:path[4]")]').locator('//td[contains(@class,"path variable_value")]');
        this._encodeTargetLocationProtocolValue = this.page.locator('//tr[contains(@name,"encode-subtitle-action-configuration:folder-mappings[4]:resource-target-location[1]:protocol[0]")]').locator('//td[contains(@class,"protocol variable_value")]');
        this._targetLocationPathValue = this.page.locator('//tr[contains(@name,"encode-subtitle-action-configuration:folder-mappings[4]:resource-target-location[1]:path[4]")]').locator('//td[contains(@class,"path variable_value")]');
    }

    async editEncodeSubtitleConfig(requireAssetCreation: boolean, encodeFolderResource: string, encodeFormat: string, encodeReferenceName: string, encodeBaseLocationProtocol: string, baseLocationPath: string, encodeTargetLocationProtocol: string, targetLocationPath: string) {

        await this._encodeFolderResource.selectOption(encodeFolderResource);
        await this._encodeFormat.selectOption(encodeFormat);

        if (requireAssetCreation == true) {
            await this._requireAssetCreation.locator('//input[@value="true"]').check();
        }
        if (requireAssetCreation == false) {
            await this._requireAssetCreation.locator('//input[@value="false"]').check();
        }

        await this.enterText(this._encodeReferenceName, encodeReferenceName);
        await this._expandFolderMappings.click();
        await this._encodeBaseLocationProtocol.selectOption(encodeBaseLocationProtocol);
        await this.enterText(this._baseLocationPath, baseLocationPath);
        await this._encodeTargetLocationProtocol.selectOption(encodeTargetLocationProtocol);
        await this.enterText(this._targetLocationPath, targetLocationPath);
        await this.saveButton.click();
        await this.expandAll.click();
    }

    async getRequireAssetCreationValue() {

        return await this._requireAssetCreationValue.textContent() == 'true';
    }
}
