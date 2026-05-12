import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../actionBase'
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: JEF HTTP Message PLUGIN_TYPE: Message*/
export class MessageAction extends ActionBase {

    private readonly _urlInput: Locator;
    private readonly _httpMethodDropdown: Locator;
    private readonly _urlInputValue: Locator;
    private readonly _httpMethodDropdownValue: Locator;

    get urlInputValue(): FlexLocator{
        return this._urlInputValue;
    }

    get httpMethodDropdownValue(): FlexLocator{
        return this._httpMethodDropdownValue;
    }
    
    constructor(page: Page) {
        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3192
        super(page);
        this._urlInput = this.page.getByTestId('http-message-configuration:request-message:url');
        this._urlInputValue = this.page.locator("td[class='url variable_value cell-width-33'] span[class='value']");
        this._httpMethodDropdown = this.page.getByTestId('http-message-configuration:request-message:http-method');
        this._httpMethodDropdownValue = this.page.locator("td[class='http-method variable_value cell-width-33'] span[class='value']");
    }

    async editJefHttpMessageConfig(urlInput: string, httpMethod: string) {

        await this.enterText(this._urlInput, urlInput);
        await this._httpMethodDropdown.selectOption({label: httpMethod});
        await this.saveButton.click();
        await this.expandAll.click();
    }
}
