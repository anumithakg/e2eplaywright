import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: Aspera Console Deliver PLUGIN_TYPE: Deliver*/
export class AsperaConsoleDeliver extends ActionBase {

    private readonly _sourceUserNameInput: Locator;
    private readonly _sourcePasswordInput: Locator;
    private readonly _sourcePathInput: Locator;
    private readonly _destinationUserInput: Locator;
    private readonly _destinationPasswordInput: Locator;
    private readonly _sourceUserNameValue: Locator;
    private readonly _sourcePathValue: Locator;
    private readonly _destinationUserValue: Locator;
    private readonly _destinationPasswordValue: Locator;
    private readonly _sourcePasswordValue: Locator;
  
    get sourceUserNameValue(): FlexLocator {
        return this._sourceUserNameValue;
    }

    get sourcePathValue(): FlexLocator {
        return this._sourcePathValue;
    }

    get destinationUserValue(): FlexLocator {
        return this._destinationUserValue;
    }

    get sourcePasswordValue(): FlexLocator {
        return this._sourcePasswordValue;
    }

    get destinationPasswordValue(): FlexLocator {
        return this._destinationPasswordValue;
    }

    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3220
        super(page);
        this._sourceUserNameInput = this.page.getByTestId('aspera-console-deliver:transfer-source:source-user');
        this._sourceUserNameValue = this.page.locator("td[class='source-user variable_value cell-width-33'] span[class='value']");
        this._sourcePasswordInput = this.page.locator("//div[@data-e2e='aspera-console-deliver:transfer-source:source-password']//input");
        this._sourcePasswordValue = this.page.locator("//input[@id='593687_source-password_362010']");
        this._sourcePathInput = this.page.locator("//input[@data-e2e='aspera-console-deliver:transfer-source:source-path']");
        this._sourcePathValue = this.page.locator("td[class='source-path variable_value cell-width-33'] span[class='value']");
        this._destinationUserInput = this.page.getByTestId('aspera-console-deliver:transfer-destination:destination-user');
        this._destinationUserValue = this.page.locator("td[class='destination-user variable_value cell-width-33'] span[class='value']");
        this._destinationPasswordInput = this.page.locator("//div[@data-e2e='aspera-console-deliver:transfer-destination:destination-password']//input");
        this._destinationPasswordValue = this.page.locator("//input[@id='593694_destination-password_362017']");
    }

    async editAsperaConsoleDeliverConfig(sourceUserName: string, sourcePassword: string, sourcePath: string, destinationUser: string, destinationPassword: string) {

        await this.enterText(this._sourceUserNameInput, sourceUserName);
        await this.enterText(this._sourcePasswordInput, sourcePassword);
        await this.enterText(this._sourcePathInput, sourcePath);
        await this.enterText(this._destinationUserInput, destinationUser);
        await this.enterText(this._destinationPasswordInput, destinationPassword);
        await this.saveButton.click();
        await this.expandAll.click();
    }
}