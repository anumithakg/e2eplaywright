import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: Audio Waveform PLUGIN_TYPE: Extract*/
export class ExtractAudioWaveformAction extends ActionBase {

    private readonly _transcodeResource: Locator;
    private readonly _transcodeResourceValue: Locator;

    get transcodeResourceValue(): FlexLocator {
        return this._transcodeResourceValue;
    }

    constructor(page: Page) {

        // Created a ticket to remove index from data e2e https://dalet.atlassian.net/browse/FA-3192
        super(page);
        this._transcodeResource = this.page.locator('//select[@name=\'____mio_field____extract-audio-waveform-configuration:execution-resource[0]\']');
        this._transcodeResourceValue = this.page.locator('//td[contains(@class,"execution-resource variable_value")]');
    }

    async editAudioWaveformConfig(transcodeResource: string) {

        await this._transcodeResource.selectOption(transcodeResource);
        await this.saveButton.click();
        await this.expandAll.click();
    }
}
