import {Locator, Page} from 'playwright-core';
import {FlexLocator, FlexTestUtil} from 'flex-basepage';
import {ActionBase} from '../actionBase'

export class User extends ActionBase {

    private readonly _userNameInput: Locator;
    private readonly _accountNameInput: Locator;
    private readonly _roleNameInput: Locator;
    private readonly _firstNameInput: Locator;
    private readonly _lastNameInput: Locator;
    private readonly _mailInput: Locator;
    private readonly _accountNameInputValue: Locator;
    private readonly _userDetailsTab: Locator;
    private readonly _userNameInputValue: Locator;
    private readonly _roleNameInputValue: Locator;
    private readonly _firstNameInputValue: Locator;
    private readonly _lastNameInputValue: Locator;
    private readonly _mailInputValue: Locator;
    private readonly _errorMessage: Locator;

    get errorMessage(): FlexLocator {
        return this._errorMessage;
    }

    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3220

        super(page);
        this._userNameInput = this.page.locator('//input[@name="username"]');
        this._accountNameInput = this.page.locator('//select[@name="account"]');
        this._accountNameInputValue = this.page.locator('//a[@id=\'account_link\']');
        this._roleNameInput = this.page.locator('//select[contains(@name,"role")]');
        this._roleNameInputValue = this.page.locator('//a[@id=\'role_link\']');
        this._firstNameInput = this.page.locator('//input[@name="first_name"]');
        this._firstNameInputValue = this.page.locator('//td[text()[normalize-space()=\'firstName\']]');
        this._lastNameInput = this.page.locator('//input[@name="last_name"]');
        this._lastNameInputValue = this.page.locator('//td[text()[normalize-space()=\'lastName\']]');
        this._mailInput = this.page.locator('//input[@name="email"]');
        this._mailInputValue = this.page.locator('(//td[text()=\'Email\']/following-sibling::td)[1]');
        this._userDetailsTab = this.page.locator('#user_details_subview_tab');
        this._userNameInputValue = this.page.locator('//td[contains(text(),\'playwright\')]');
        this._errorMessage = this.page.locator('//p[text()=\'The following mandatory fields have not been set:\']');
    }
    
    get userNameInputValue(): FlexLocator {
        return this._userNameInputValue;
    }

    get accountNameInputValue(): FlexLocator {
        return this._accountNameInputValue;
    }

    get roleNameInputValue(): FlexLocator {
        return this._roleNameInputValue;
    }

    get firstNameInputValue(): FlexLocator {
        return this._firstNameInputValue;
    }

    get lastNameInputValue(): FlexLocator {
        return this._lastNameInputValue;
    }

    get mailInputValue(): FlexLocator {
        return this._mailInputValue;
    }

    get userDetailsTab(): FlexLocator {
        return this._userDetailsTab;
    }

    async createNewUser(userName: string, accountType: string, roleType: string, firstName: string, lastName: string, email: string) {

        await this.enterText(this._userNameInput, userName);
        await this._accountNameInput.selectOption({label: accountType})
        await this._roleNameInput.selectOption({label: roleType});
        await this.enterText(this._firstNameInput, firstName);
        await this.enterText(this._lastNameInput, lastName);
        await this.enterText(this._mailInput, email);
        await this.saveButton.click();
    }

    async deleteUser() {

        await this.deleteButton.click();
        await this.popupYesButton.click();
        await this._userDetailsTab.click();
        await FlexTestUtil.expect(this.deleteMessage).toBeVisible();
    }
}
