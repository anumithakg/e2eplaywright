import {Locator, Page} from 'playwright-core';
import {BasePageObject, FlexLocator} from 'flex-basepage';
import {EnvVariableManager} from '../util/envVariableManager';

export class Login extends BasePageObject {

    private readonly _userName: Locator;
    private readonly _password: Locator;
    private readonly _loginButton: Locator;
    private readonly _authenticationError: Locator;
    private readonly _mfaNotNowButton: Locator;

    get loginButton(): FlexLocator {
        return this._loginButton;
    }

    get authenticationError(): FlexLocator {
        return this._authenticationError;
    }

    constructor(page: Page) {
        super(page);
        this._userName = this.page.getByTestId('username');
        this._password = this.page.getByTestId('password');
        this._loginButton = this.page.getByTestId('submit');
        this._authenticationError = this.page.locator('.flex-search-error-text-wrapper');
        this._mfaNotNowButton = this.page.getByTestId('mfa-introduction-not-now-button');
    }

    /* By default, accountName set in the playwright.config.ts
    We can override the accountName and pass it from spec file.*/
    async doLogin(accountName?: string) {

        const credential = EnvVariableManager.getLoginCredentials(accountName);

        await this.enterText(this._userName, `${credential.username}`);
        await this.enterText(this._password, `${credential.password}`);
        await this._loginButton.click();
        if ((this.page.url()).includes('/mfa/setup/')) {
            await this._mfaNotNowButton.click();
        }
    }
}
