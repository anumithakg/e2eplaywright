import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: Set Metadata Def PLUGIN_TYPE: Set Schema*/
export class SetSchemaAction extends ActionBase {

    private readonly _schemaNameInput: Locator;
    private readonly _schemaNameInputValue: Locator;

    constructor(page: Page) {

        // TODO remove the index from the data e2e: https://dalet.atlassian.net/browse/FA-3220
        super(page);
        this._schemaNameInput = this.page.getByTestId('Default set schema:Schema Name[0]');
        this._schemaNameInputValue = this.page.locator('//td[@class="Schema Name variable_value cell-width-33"]');
    }

    get schemaNameInputValue(): FlexLocator {
        return this._schemaNameInputValue;
    }

    async editSetMetaDefSchemaConfig(schemaName: string) {

        await this._schemaNameInput.selectOption(schemaName);
        await this.saveButton.click();
        await this.expandAll.click();
    }
}