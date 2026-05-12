import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: RioBroker Archive PLUGIN_TYPE: Archive*/
export class RioBrokerArchive extends ActionBase {

    private readonly _rioBrokerURLInput: Locator;
    private readonly _trustSelfSignedRadioBtn: Locator;
    private readonly _rioBrokerUsernameInput: Locator;
    private readonly _rioBrokerPasswordInput: Locator;
    private readonly _brokerNameInput: Locator;
    private readonly _flexBasePathInput: Locator;
    private readonly _rioBrokerBasePathInput: Locator;
    private readonly _indexPFRRadioBtn: Locator;
    private readonly _rioBrokerURLInputValue: Locator;
    private readonly _trustSelfSignedValue: Locator;
    private readonly _rioBrokerUsernameInputValue: Locator;
    private readonly _brokerNameInputValue: Locator;
    private readonly _flexBasePathInputValue: Locator;
    private readonly _rioBrokerBasePathInputValue: Locator;
    private readonly _indexPFRValue: Locator;

    get rioBrokerURLInputValue(): FlexLocator {
        return this._rioBrokerURLInputValue;
    }

    get rioBrokerUsernameInputValue(): FlexLocator {
        return this._rioBrokerUsernameInputValue;
    }

    get brokerNameInputValue(): FlexLocator {
        return this._brokerNameInputValue;
    }

    get flexBasePathInputValue(): FlexLocator {
        return this._flexBasePathInputValue;
    }

    get rioBrokerBasePathInputValue(): FlexLocator {
        return this._rioBrokerBasePathInputValue;
    }

    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3217
        super(page);
        this._rioBrokerURLInput = this.page.locator('//input[@data-e2e=\'rio-broker-archive-configuration:rio-broker-url\']');
        this._rioBrokerURLInputValue = this.page.locator('//td[contains(@class,\'rio-broker-url variable_value\')]//span');
        this._trustSelfSignedRadioBtn = this.page.locator('((//tr[@class=\'block \']/following-sibling::tr)[1]//following::div//td[2]/input[@value=\'true\'])[1]');
        this._trustSelfSignedValue = this.page.locator('(//td[@class=\' wrapword\']//span)[1]');
        this._rioBrokerUsernameInput = this.page.locator('//input[@data-e2e=\'rio-broker-archive-configuration:username\']');
        this._rioBrokerUsernameInputValue = this.page.locator('//td[contains(@class,\'username variable_value\')]//span');
        this._rioBrokerPasswordInput = this.page.locator('//div[@class=\'password_field\']//input');
        this._brokerNameInput = this.page.locator('//input[@data-e2e=\'rio-broker-archive-configuration:broker-name\']');
        this._brokerNameInputValue = this.page.locator('//td[contains(@class,\'broker-name variable_value\')]//span');
        this._flexBasePathInput = this.page.getByTestId('rio-broker-archive-configuration:path-mappings:flex-base-path');
        this._flexBasePathInputValue = this.page.locator('//td[contains(@class,\'flex-base-path variable_value\')]//span');
        this._rioBrokerBasePathInput = this.page.getByTestId('rio-broker-archive-configuration:path-mappings:broker-base-path');
        this._rioBrokerBasePathInputValue = this.page.locator('//td[contains(@class,\'broker-base-path variable_value\')]//span');
        this._indexPFRRadioBtn = this.page.locator('((//tr[@class=\'block \']/following-sibling::tr)[1]//following::div//td[2]/input[@value=\'true\'])[2]');
        this._indexPFRValue = this.page.locator('(//td[@class=\' wrapword\']//span)[2]');
    }

    async trustSelfSignedValue() {

        return await this._trustSelfSignedValue.textContent() == 'true';
    }

    async getindexPFRValue() {

        return await this._indexPFRValue.textContent() == 'true';
    }

    async editRioBrokerArchiveConfig(rioBrokerURL: string, trustSelfSigned: boolean, rioBrokerUsername: string, rioBrokerPassword: string, brokerName: string, flexBasePath: string, rioBrokerBasePath: string, PFR: boolean) {

        await this.enterText(this._rioBrokerURLInput, rioBrokerURL);

        // To Check Trust Self-Signed Radio Button
        if (trustSelfSigned == true) {
            await this._trustSelfSignedRadioBtn.check();
        }
        await this.enterText(this._rioBrokerUsernameInput, rioBrokerUsername);
        await this.enterText(this._rioBrokerPasswordInput, rioBrokerPassword);
        await this.enterText(this._brokerNameInput, brokerName);
        await this.enterText(this._flexBasePathInput, flexBasePath);
        await this.enterText(this._rioBrokerBasePathInput, rioBrokerBasePath);

        // To Check Index Timecode Data for PFR Radio Button
        if (PFR == true) {
            await this._indexPFRRadioBtn.check();
        }
        await this.saveButton.click();
        await this.expandAll.click();
    }
}
