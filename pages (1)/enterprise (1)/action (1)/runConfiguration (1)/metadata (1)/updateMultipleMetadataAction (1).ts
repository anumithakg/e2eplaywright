import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: Update Multiple Objects Metadata Field PLUGIN_TYPE: Set Metadata*/
export class UpdateMultipleMetadataAction extends ActionBase {

    private readonly _metadataFieldInput: Locator;
    private readonly _metadataJsonInput: Locator;
    private readonly _mioObjectLookupInput: Locator;
    private readonly _metadataFieldValue: Locator;
    private readonly _metadataJsonValue: Locator;
    private readonly _mioObjectLookupValue: Locator;

    get metadataFieldValue(): FlexLocator {

        return this._metadataFieldValue;
    }

    get metadataJsonValue(): FlexLocator {

        return this._metadataJsonValue;
    }

    get mioObjectLookupValue(): FlexLocator {

        return this._mioObjectLookupValue;
    }
   
    constructor(page: Page) {

        // To remove the index from the data e2e: https://dalet.atlassian.net/browse/FA-3216
        super(page);
        this._metadataFieldInput = this.page.getByTestId('____mio_field____update-multiple-mioObjects-metadata-field:metadata-field-name').getByTestId('update-multiple-mioObjects-metadata-field:metadata-field-name');
        this._metadataJsonInput = this.page.getByTestId('update-multiple-mioObjects-metadata-field:json-variable-name');
        this._mioObjectLookupInput = this.page.getByTestId('update-multiple-mioObjects-metadata-field:mioobject-lookup-field');

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3217
        this._metadataFieldValue = this.page.locator('//td[@class="metadata-field-name variable_value cell-width-33"]');
        this._metadataJsonValue = this.page.locator('//td[@class="json-variable-name variable_value cell-width-33"]');
        this._mioObjectLookupValue = this.page.locator('//td[@class="mioobject-lookup-field variable_value cell-width-33"]');
    }

    async editMultipleObjectsMetadata(metadataField: string, metadataJson: string, mioObjectLookup: string) {

        await this._metadataFieldInput.fill(metadataField);
        await this._metadataJsonInput.fill(metadataJson);
        await this._mioObjectLookupInput.clear();
        await this._mioObjectLookupInput.fill(mioObjectLookup);
        await this.saveButton.click();
        await this.expandAll.click();
    }
}
