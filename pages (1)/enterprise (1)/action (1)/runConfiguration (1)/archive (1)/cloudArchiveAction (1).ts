import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: Cloud Archive PLUGIN_TYPE: Archive*/
export class CloudArchiveAction extends ActionBase {

    private readonly _fileProcessorResourceInput: Locator;
    private readonly _archiveTierInput: Locator;
    private readonly _archiveMediaFilesCheckbox: Locator;
    private readonly _fileProcessorResourceInputValue: Locator;
    private readonly _archiveTierInputValue: Locator;
    private readonly _archiveMediaFilesCheckboxValue: Locator;

    get fileProcessorResourceInputValue(): FlexLocator {
        return this._fileProcessorResourceInputValue;
    }

    get archiveTierInputValue(): FlexLocator {
        return this._archiveTierInputValue;
    }

    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3217
        super(page);
        this._fileProcessorResourceInput = this.page.locator('//select[@data-e2e=\'cloud-archive-action-configuration:execution-resource[0]\']');
        this._fileProcessorResourceInputValue = this.page.locator('//td[contains(@class,\'execution-resource variable_value\')]//a');
        this._archiveTierInput = this.page.locator('select[data-e2e=\'cloud-archive-action-configuration:archive-tier\']');
        this._archiveTierInputValue = this.page.locator('//span[text()=\'STANDARD\']');
        this._archiveMediaFilesCheckbox = this.page.locator('(//span[text()=\'Media files are archived when this option is set to true.\']/following::input)[1]');
        this._archiveMediaFilesCheckboxValue = this.page.locator('(//td[contains(@class,\'nowrap archive-media-files\')]/following::tbody/tr/td/span)[1]');
    }

    async getArchiveMediaFiles() {

        return await this._archiveMediaFilesCheckboxValue.textContent() == 'true';
    }

    async editCloudArchiveConfig(transcodeResource: string, archiveTierTypes: string, archiveMediaFiles: boolean) {

        await this._fileProcessorResourceInput.selectOption(transcodeResource);
        await this._archiveTierInput.selectOption(archiveTierTypes);

        if (archiveMediaFiles == true) {
            await this._archiveMediaFilesCheckbox.check();
        }
        await this.saveButton.click();
        await this.expandAll.click();
    }
}
