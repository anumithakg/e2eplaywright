import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: Add to/Create Group PLUGIN_TYPE: Add to Group*/
export class AddToCreateGroupAction extends ActionBase {

    private readonly _expandGroupName: Locator;
    private readonly _expandReferenceNamePrefix: Locator;
    private readonly _expandTargetAssetId: Locator;
    private readonly _inputGroupName: Locator;
    private readonly _inputTargetAssetId: Locator;
    private readonly _inputReferenceNamePrefix: Locator;
    private readonly _groupNameValue: Locator;
    private readonly _targetAssetIdValue: Locator;
    private readonly _referenceNamePrefixValue: Locator;

    get targetAssetIdValue(): FlexLocator {
        return this._targetAssetIdValue;
    }

    get referenceNamePrefixValue(): FlexLocator {
        return this._referenceNamePrefixValue;
    }

    get groupNameValue(): FlexLocator {
        return this._groupNameValue;
    }
    
    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3092
        super(page);
        this._inputTargetAssetId = this.page.locator('//input[@type="text" and @name="____mio_field____group-manipulation-command:target-asset-id[0]"]');
        this._expandTargetAssetId = this.page.locator('//tr[contains(@name,\'target-asset-id[0]\')]//child::a[@title=\'Add a new item (will save current edit)\']');
        this._inputGroupName = this.page.locator('//input[@type="text" and @name="____mio_field____group-manipulation-command:group-name[1]"]');
        this._expandReferenceNamePrefix = this.page.locator('//tr[contains(@name,\'reference-name-prefix[0]\')]//child::a[@title=\'Add a new item (will save current edit)\']');
        this._inputReferenceNamePrefix = this.page.locator('//input[@type="text" and @name="____mio_field____group-manipulation-command:reference-name-prefix[2]"]');
        this._expandGroupName = this.page.locator('//tr[contains(@name,\'group-name[0]\')]//child::a[@title=\'Add a new item (will save current edit)\']');
        this._targetAssetIdValue = this.page.locator('//td[contains(@class,"target-asset-id variable_value")]');
        this._referenceNamePrefixValue = this.page.locator('//td[contains(@class,"reference-name-prefix variable_value")]');
        this._groupNameValue = this.page.locator('//td[contains(@class,"group-name variable_value")]');
    }

    async editAddToCreateGroupConfig(groupName: string, referenceNamePrefix: string, assetId: string) {

        await this._expandTargetAssetId.click();
        await this.enterText(this._inputTargetAssetId, assetId);

        await this._expandGroupName.click();
        await this.enterText(this._inputGroupName, groupName);

        await this._expandReferenceNamePrefix.click();
        await this.enterText(this._inputReferenceNamePrefix, referenceNamePrefix);

        await this.saveButton.click();
        await this.expandAll.click();
    }
}
