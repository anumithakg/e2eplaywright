import {Locator, Page} from 'playwright-core';
import {FlexTestUtil} from 'flex-basepage';
import {ActionBase} from '../actionBase'
import {EnvVariableManager} from '../../util/envVariableManager';

export class CreateNewWizard extends ActionBase {

    private readonly _wizardNameSave: Locator;
    private readonly _wizardNameInput: Locator;
    private readonly _pluginInput: Locator;
    private readonly _launchFromInput: Locator;
    private readonly _runRuleExpressionInput: Locator;
    private readonly _visibility: Locator;

    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3192
        super(page);
        this._wizardNameSave = this.page.locator('//button[text()="Save"]').nth(0);
        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3192
        this._wizardNameInput = this.page.getByTestId('account-name');
        this._pluginInput = this.page.locator('select[name=\'controller\']');
        this._visibility = this.page.locator('//select[@name="visibility"]');
        this._launchFromInput = this.page.locator('input[name=\'standAloneWizard\']');
        this._runRuleExpressionInput = this.page.locator('td#run-rule-expression-input>textarea');
    }

    async createExternalWizard(wizardName: string, pluginType: string, expression: string) {

        await this.enterText(this._wizardNameInput, wizardName);
        await this._pluginInput.selectOption({label: pluginType});
        await this._visibility.selectOption({label: EnvVariableManager.getLoginCredentials().account});
        await this._launchFromInput.check();
        await this.enterText(this._runRuleExpressionInput, expression);
        await this._wizardNameSave.click();
        await FlexTestUtil.expect(await this._wizardNameInput.inputValue()).toEqual(wizardName);
    }
}
