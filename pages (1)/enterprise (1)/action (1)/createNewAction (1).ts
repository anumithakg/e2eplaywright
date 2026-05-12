import {Locator, Page} from 'playwright-core';
import {FlexLocator, FlexTestUtil} from 'flex-basepage';
import {ActionBase} from '../actionBase'
import {EnvVariableManager} from '../../util/envVariableManager';

export class CreateNewAction extends ActionBase {

    private readonly _actionNameInput: Locator;
    private readonly _actionNameSave: Locator;
    private readonly _pluginType: Locator;
    private readonly _plugin: Locator;
    private readonly _actionName: Locator;
    private readonly _actionId: Locator;
    private readonly _actionType: Locator;
    private readonly _actionTypePlugin: Locator;
    private readonly _visibility: Locator;
    
    get actionId(): FlexLocator {
        return this._actionId;
    }
    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3192
        super(page);
        this._actionNameInput = this.page.locator('//input[@type=\'text\' and @name=\'name\']');
        this._actionNameSave = this.page.locator('//button[text()="Save"]').nth(0);
        this._pluginType = this.page.locator('//select[contains(@name,"plugin_type")]');
        this._plugin = this.page.locator('//select[contains(@name,"classname")]');
        this._actionName = this.page.locator('//tr[@id="nameRow"]//td[@class="breakword"]');
        this._actionId = this.page.locator('//tr[@class="vtop"]//td[text()="ID"]//following-sibling::td');

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3192
        this._actionType = this.page.locator('//*[@id="subview_layout"]/table/tbody/tr/td/table/tbody/tr[11]/td[2]');
        this._actionTypePlugin = this.page.locator('//*[@id="subview_layout"]/table/tbody/tr/td/table/tbody/tr[11]/td[4]')
        this._visibility = this.page.locator('//select[@name="visibility"]');
    }

    async createNewAction(actionName: string, pluginType: string, plugin: string) {

        await this.enterText(this._actionNameInput, actionName);
        await this._pluginType.selectOption({label: pluginType});
        await this._plugin.selectOption({label: plugin});
        await this._visibility.selectOption({label: EnvVariableManager.getLoginCredentials().account});
        await this._actionNameSave.click();
        await FlexTestUtil.expect(this._actionName).toHaveText(actionName);
        await FlexTestUtil.expect(this._actionType).toHaveText(pluginType);
        await FlexTestUtil.expect(this._actionTypePlugin).toHaveText(plugin);
        return Number(await this._actionId.textContent());
    }
}
