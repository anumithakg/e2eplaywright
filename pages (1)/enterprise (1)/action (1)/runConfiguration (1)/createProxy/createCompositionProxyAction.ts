import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: Create Composition Proxy PLUGIN_TYPE: Create Proxy*/
export class CreateCompositionProxy extends ActionBase {

    private readonly _transcodeResource: Locator;
    private readonly _tanscodeProfile: Locator;
    private readonly _outputFolderResource: Locator;
    private readonly _transcodeResourceValue: Locator;
    private readonly _transcodeProfileValue: Locator;
    private readonly _outputFolderResourceValue: Locator;

    get transcodeResourceValue(): FlexLocator {
        return this._transcodeResourceValue;
    }
    get transcodeProfileValue(): FlexLocator {
        return this._transcodeProfileValue;
    }
    get outputFolderResourceValue(): FlexLocator {
        return this._outputFolderResourceValue;
    }

    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3220
        super(page);
        this._transcodeResource = this.page.getByTestId('composition-sequence-proxy-configuration:execution-resource[0]');
        this._tanscodeProfile = this.page.getByTestId('composition-sequence-proxy-configuration:profile[1]');
        this._outputFolderResource = this.page.getByTestId('composition-sequence-proxy-configuration:destination[3]:output-resource[0]');
        this._transcodeResourceValue = this.page.locator('//td[@class=\'execution-resource variable_value cell-width-33\']//a[@id=\'object_link\']');
        this._transcodeProfileValue = this.page.locator('//td[@class=\'profile variable_value cell-width-33\']//a[@id=\'object_link\']');
        this._outputFolderResourceValue = this.page.locator('//td[@class=\'output-resource variable_value cell-width-33\']//a[@id=\'object_link\']');
    }

    async editCompositionProxyConfig(transcodeResource: string, transcodeProfile: string, outputFolderResource: string) {

        await this._transcodeResource.selectOption(transcodeResource);
        await this._tanscodeProfile.selectOption(transcodeProfile);
        await this._outputFolderResource.selectOption(outputFolderResource);
        await this.saveButton.click();
        await this.expandAll.click();
    }
}