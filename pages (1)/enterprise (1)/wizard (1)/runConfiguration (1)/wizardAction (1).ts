import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../actionBase'

export class WizardAction extends ActionBase {

    private readonly _externalUrlInput: Locator;
    private readonly _displayTitleBar: Locator;
    private readonly _urlInputValue: Locator;
    private readonly _displayTitleValue: Locator;

    get urlInputValue() {
        return this._urlInputValue;
    }

    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3192
        super(page);
        this._externalUrlInput = this.page.getByTestId('external-wizard:external-url');
        this._urlInputValue = this.page.locator('//td[contains(@class,\'external-url variable_value\')]');
        this._displayTitleBar = this.page.getByTestId('____mio_field____external-wizard:display-title-bar');
        this._displayTitleValue = this.page.locator('//td[contains(@class,\'display-title-bar variable_value\')]');
    }

    async editExternalWizardConfig(urlInput: string, displayTitleBar: boolean) {

        await this.enterText(this._externalUrlInput, urlInput);
        if (displayTitleBar == true) {
            await this._displayTitleBar.locator('//input[@value="true"]').check();
        }
        if (displayTitleBar == false) {
            await this._displayTitleBar.locator('//input[@value="false"]').check();
        }
        await this.saveButton.click();
        await this.expandAll.click();
    }

    async getDisplayTitleStatus() {

        return await this._displayTitleValue.textContent() == 'Yes';
    }
}
