import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: Add to Group PLUGIN_TYPE: Add to Group*/
export class AddToGroupAction extends ActionBase {

    private readonly _expandSourceMember: Locator;
    private readonly _sourceMemberAssetContext: Locator;
    private readonly _expandTargetGroupAssetContext: Locator;
    private readonly _expandCurrentAsset: Locator;
    private readonly _inputSourceMemberAssetContext: Locator;
    private readonly _inputCurrentAssetSourceMember: Locator;
    private readonly _inputTargetGroupAssetContext: Locator;
    private readonly _sourceMemberAssetContextValue: Locator;
    private readonly _currentAssetSourceMemberValue: Locator;
    private readonly _targetGroupAssetContextValue: Locator;

    get currentAssetSourceMemberValue(): FlexLocator {
        return this._currentAssetSourceMemberValue;
    }

    get targetGroupAssetContextValue(): FlexLocator {
        return this._targetGroupAssetContextValue;
    }

    get sourceMemberAssetContextValue(): FlexLocator {
        return this._sourceMemberAssetContextValue;
    }
    
    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3092
        super(page);
        this._expandTargetGroupAssetContext = this.page.locator('//tr[contains(@name,\'target_group_asset_context\')]//child::a[@title=\'Add a new item (will save current edit)\']');
        this._expandSourceMember = this.page.locator('//tr[contains(@name,\'source_members[0]\')]//child::a[@title=\'Add a new item (will save current edit)\']');
        this._sourceMemberAssetContext = this.page.locator('//tr[contains(@name,\'source_member_asset_context[0]\')]//child::a[@title=\'Add a new item (will save current edit)\']');
        this._expandCurrentAsset = this.page.locator('//tr[contains(@name,\'current_asset_source_member\')]//child::a[@title=\'Add a new item (will save current edit)\']');
        this._inputTargetGroupAssetContext = this.page.locator('//input[@type="text" and @name="____mio_field____default_add_to_group:target_group_asset_context[0]"]');
        this._inputCurrentAssetSourceMember = this.page.locator('//input[@type="text" and @name="____mio_field____default_add_to_group:current_asset_source_member[2]:membership_name[0]"]');
        this._inputSourceMemberAssetContext = this.page.locator('//input[@type="text" and @name="____mio_field____default_add_to_group:source_members[1]:source_member_asset_context[0]"]');
        this._targetGroupAssetContextValue = this.page.locator('//td[contains(@class,"target_group_asset_context variable_value")]');
        this._sourceMemberAssetContextValue = this.page.locator('//td[contains(@class,"source_member_asset_context variable_value")]');
        this._currentAssetSourceMemberValue = this.page.locator('//td[contains(@class,"membership_name variable_value")]');
    }

    async editAddToGroupConfig(targetAssetName: string, membershipName: string, sourceMemberName: string) {

        await this._expandTargetGroupAssetContext.click();
        await this.enterText(this._inputTargetGroupAssetContext, targetAssetName);

        await this._expandSourceMember.click();
        await this._sourceMemberAssetContext.click();
        await this.enterText(this._inputSourceMemberAssetContext, sourceMemberName);

        await this._expandCurrentAsset.click();
        await this.enterText(this._inputCurrentAssetSourceMember, membershipName);

        await this.saveButton.click();
        await this.expandAll.click();
    }
}
