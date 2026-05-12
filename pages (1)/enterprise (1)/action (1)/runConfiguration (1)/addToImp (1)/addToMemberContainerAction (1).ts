import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: Add to Member Container PLUGIN_TYPE: Add to IMP*/
export class AddToMemberContainerAction extends ActionBase {

    private readonly _expandSourceMember: Locator;
    private readonly _sourceMemberAssetContext: Locator;
    private readonly _expandTargetAssetMemberContainerContext: Locator;
    private readonly _expandCurrentAsset: Locator;
    private readonly _inputSourceMemberAssetContext: Locator;
    private readonly _inputCurrentAssetSourceMember: Locator;
    private readonly _inputTargetAssetMemberContainerContext: Locator;
    private readonly _sourceMemberAssetValue: Locator;
    private readonly _targetAssetMemberContainerValue: Locator;
    private readonly _currentAssetSourceMemberValue: Locator;

    get sourceMemberAssetValue(): FlexLocator {
        return this._sourceMemberAssetValue;
    }

    get targetAssetMemberContainerValue(): FlexLocator {
        return this._targetAssetMemberContainerValue;
    }

    get currentAssetSourceMemberValue(): FlexLocator {
        return this._currentAssetSourceMemberValue;
    }
    
    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3092
        super(page);
        this._expandTargetAssetMemberContainerContext = this.page.locator('//tr[contains(@name,\'target_asset_member_container_context\')]//child::a[@title=\'Add a new item (will save current edit)\']');
        this._expandSourceMember = this.page.locator('//tr[contains(@name,\'source_members[0]\')]//child::a[@title=\'Add a new item (will save current edit)\']');
        this._sourceMemberAssetContext = this.page.locator('//tr[contains(@name,\'source_member_asset_context[0]\')]//child::a[@title=\'Add a new item (will save current edit)\']');
        this._expandCurrentAsset = this.page.locator('//tr[contains(@name,\'current_asset_source_member\')]//child::a[@title=\'Add a new item (will save current edit)\']');
        this._inputTargetAssetMemberContainerContext = this.page.locator('//input[@type="text" and @name="____mio_field____default_add_to_member_container:target_asset_member_container_context[0]"]');
        this._inputCurrentAssetSourceMember = this.page.locator('//input[@type="text" and @name="____mio_field____default_add_to_member_container:current_asset_source_member[2]:membership_name[0]"]');
        this._inputSourceMemberAssetContext = this.page.locator('//input[@name="____mio_field____default_add_to_member_container:source_members[1]:source_member_asset_context[0]"]');
        this._sourceMemberAssetValue = this.page.locator('//td[contains(@class,"source_member_asset_context variable_value")]');
        this._targetAssetMemberContainerValue = this.page.locator('//td[contains(@class,"target_asset_member_container_context variable_value")]');
        this._currentAssetSourceMemberValue = this.page.locator('//td[contains(@class,"membership_name variable_value")]');
    }

    async editTargetAssetMemberContext(assetName: string) {

        await this._expandTargetAssetMemberContainerContext.click();
        await this.enterText(this._inputTargetAssetMemberContainerContext, assetName);
    }

    async editCurrentAssetSourceMember(membershipName: string) {

        await this._expandCurrentAsset.click();
        await this.enterText(this._inputCurrentAssetSourceMember, membershipName);
    }

    async editSourceMemberAssetContext(sourceMemberName: string) {

        await this._expandSourceMember.click();
        await this._sourceMemberAssetContext.click();
        await this.enterText(this._inputSourceMemberAssetContext, sourceMemberName);
    }
}
