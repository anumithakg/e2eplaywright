import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: Set Metadata PLUGIN_TYPE: Set Metadata*/
export class SetMetadataAction extends ActionBase {

    private readonly _metadataDefinitionInput: Locator;
    private readonly _metadataDefinitionValue: Locator;

    get metadataDefinitionValue(): FlexLocator {
        return this._metadataDefinitionValue;
    }

    constructor(page: Page) {

        // To remove the index from the data e2e: https://dalet.atlassian.net/browse/FA-3216
        super(page);
        this._metadataDefinitionInput = this.page.getByTestId('Default set metadata:metadata-definition[0]');
       
        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3217
        this._metadataDefinitionValue = this.page.locator('//td[@class="metadata-definition variable_value cell-width-33"]');
    }

    async editSetMetadataConfig(metadataDefinition: string) {

        await this._metadataDefinitionInput.selectOption(metadataDefinition);
        await this.saveButton.click();
        await this.expandAll.click();
    }
}