import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: Segmented Proxy PLUGIN_TYPE: Create Proxy*/
export class SegmentedProxy extends ActionBase {

    private readonly _transcodeResourceInput: Locator;
    private readonly _outputFolderResourceInput: Locator;
    private readonly _videoAssetIDsInput: Locator;
    private readonly _audioAssetIDsInput: Locator;
    private readonly _outputTypeInput: Locator;
    private readonly _transcodeResourceValue: Locator;
    private readonly _videoAssetIDsValue: Locator;
    private readonly _audioAssetIDsValue: Locator;
    private readonly _outputFolderResourceValue: Locator;
    private readonly _outputTypeValue: Locator;

    get transcodeResourceValue(): FlexLocator {
        return this._transcodeResourceValue;
    }

    get videoAssetIDsValue(): FlexLocator {
        return this._videoAssetIDsValue;
    }

    get audioAssetIDsValue(): FlexLocator {
        return this._audioAssetIDsValue;
    }

    get outputFolderResourceValue(): FlexLocator {
        return this._outputFolderResourceValue;
    }

    get outputTypeValue(): FlexLocator {
        return this._outputTypeValue;
    }

    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3220
        super(page);
        this._transcodeResourceInput = this.page.getByTestId('segmented-proxy-action-configuration:execution-resource[0]');
        this._videoAssetIDsInput = this.page.getByTestId('segmented-proxy-action-configuration:video-asset-ids');
        this._audioAssetIDsInput = this.page.getByTestId('segmented-proxy-action-configuration:audio-asset-ids');
        this._outputFolderResourceInput = this.page.getByTestId('segmented-proxy-action-configuration:output-resource[3]');
        this._outputTypeInput = this.page.getByTestId('____mio_field____segmented-proxy-action-configuration:type');
        this._transcodeResourceValue = this.page.locator('//td[@class=\'execution-resource variable_value cell-width-33\']//a[@id=\'object_link\']');
        this._videoAssetIDsValue = this.page.locator("td[class='video-asset-ids variable_value cell-width-33'] span[class='value']");
        this._audioAssetIDsValue = this.page.locator("td[class='audio-asset-ids variable_value cell-width-33'] span[class='value']");
        this._outputFolderResourceValue = this.page.locator('//td[@class=\'output-resource variable_value cell-width-33\']//a[@id=\'object_link\']');
        this._outputTypeValue = this.page.locator("td[class=' wrapword'] span[class='value']");
    }

    async editSegmentedProxyConfig(transcodeResource: string, outputFolderResource: string, videoAssetID: string, audioAssetID: string, inputFileType: string) {

        await this._transcodeResourceInput.selectOption(transcodeResource);
        await this._outputFolderResourceInput.selectOption(outputFolderResource);
        await this.enterText(this._videoAssetIDsInput, videoAssetID);
        await this.enterText(this._audioAssetIDsInput, audioAssetID);
        await this._outputTypeInput.locator(`//input[@value='${inputFileType}']`).check();
        await this.saveButton.click();
        await this.expandAll.click();
    }
}