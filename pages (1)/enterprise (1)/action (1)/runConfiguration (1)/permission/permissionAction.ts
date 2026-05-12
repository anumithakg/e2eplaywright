import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase'
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: Add ACl / Remove Acl  PLUGIN_TYPE: Permission*/
export class PermissionAction extends ActionBase {

    private readonly _listUsers: Locator;
    private readonly _listGroup: Locator;
    private readonly _addInConfigurationUser: Locator;
    private readonly _addInConfigurationGroup: Locator;
    private readonly _highlightGroupUsers: Locator;
    private readonly _listGroupValue: Locator;
    private readonly _listUserValue: Locator;

    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3220
        super(page);
        this._addInConfigurationUser = this.page.getByTestId('acl-action-configuration:users');
        this._listUsers = this.page.locator('//input[contains(@id,\'my_acl-action-configuration:users\')]');
        this._addInConfigurationGroup = this.page.getByTestId('acl-action-configuration:groups');
        this._listGroup = this.page.locator('//input[contains(@id,\'my_acl-action-configuration:groups\')]');
        this._listGroupValue = this.page.locator('//td[@class=\'groups variable_value cell-width-33\']//a[@id=\'object_link\']');
        this._listUserValue = this.page.locator('//a[contains(text(),\'superuser, playwright\')]');
        this._highlightGroupUsers = this.page.locator('//li[@class=\'yui-ac-highlight\' or @class=\'yui-ac-highlight\']');
    }

    get listGroupValue(): FlexLocator {
        return this._listGroupValue;
    }

    get listUserValue(): FlexLocator {
        return this._listUserValue;
    }

    async editAclConfigGroup(targetGroupList: string) {

        await this._addInConfigurationGroup.click();
        await this._addInConfigurationUser.click();
        await this.enterText(this._listGroup, targetGroupList);
        await this._listGroup.press('Backspace');
        // To do:currently not working with assertions either wait for or waitfortimeout is required
        const toast = this._highlightGroupUsers;
        await toast.waitFor({state: "visible"});
        await this._listGroup.press('Enter');
    }

    async editAclConfigUser(targetUserList: string) {

        await this.enterText(this._listUsers, targetUserList);
        await this._listUsers.press('Backspace')
        // To do:currently not working with assertions either wait for or waitfortimeout is required
        const toast = this._highlightGroupUsers;
        await toast.waitFor({state: "visible"});
        await this._listUsers.press('Enter');
        await this.saveButton.click();
        await this.expandAll.click();
    }
}