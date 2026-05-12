import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: Create User Defined Object PLUGIN_TYPE: Create Object*/
export class CreateUserDefinedObject extends ActionBase {

    private readonly _objectNameInput: Locator;
    private readonly _objectVariableNameInput: Locator;
    private readonly _objectTypeInput: Locator;
    private readonly _objectNameInputValue: Locator;
    private readonly _objectTypeInputValue: Locator;
    private readonly _objectVariableNameInputValue: Locator;

    get objectNameInputValue(): FlexLocator {
        return this._objectNameInputValue;
    }

    get objectTypeInputValue(): FlexLocator {
        return this._objectTypeInputValue;
    }

    get objectVariableNameInputValue(): FlexLocator {
        return this._objectVariableNameInputValue;
    }
    
    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3217
        super(page);
        this._objectNameInput = this.page.locator("//input[@data-e2e='create-user-defined-object:name']");
        this._objectNameInputValue = this.page.locator("td[class='name variable_value cell-width-33'] span[class='value']");
        this._objectTypeInput = this.page.locator("//select[@variabletype='object']");
        this._objectTypeInputValue = this.page.locator("//td[contains(@class,'type variable_value')]//a");
        this._objectVariableNameInput = this.page.locator("//input[@data-e2e='create-user-defined-object:object-id-variable-name']");
        this._objectVariableNameInputValue = this.page.locator("(//span[@class='value'][normalize-space()='udoparent'])");
    }

    async editCreateUserDefinedObjectConfig(name: string, udo: string, variableName: string) {

        await this.enterText(this._objectNameInput, name);
        await this._objectTypeInput.selectOption(udo);
        await this.enterText(this._objectVariableNameInput, variableName);
        await this.saveButton.click();
        await this.expandAll.click();
    }
}
