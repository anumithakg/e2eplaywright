import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: Add to/Create Member Container PLUGIN_TYPE: Add to IMP*/
export class AddToCreateMemberContainerAction extends ActionBase {

    private readonly _expandTargetAssetId: Locator;
    private readonly _inputTargetAssetId: Locator;
    private readonly _expandMemberContainerName: Locator;
    private readonly _inputMemberContainerName: Locator;
    private readonly _expandReferenceNamePrefix: Locator;
    private readonly _inputReferenceNamePrefix: Locator;
    private readonly _targetAssetIdValue: Locator;
    private readonly _memberContainerNameValue: Locator;
    private readonly _referenceNamePrefixValue: Locator;

    get targetAssetIdValue(): FlexLocator {
        return this._targetAssetIdValue;
    }

    get memberContainerNameValue(): FlexLocator {
        return this._memberContainerNameValue;
    }

    get referenceNamePrefixValue(): FlexLocator {
        return this._referenceNamePrefixValue;
    }

    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3092
        super(page);
        this._expandTargetAssetId = this.page.locator('//tr[contains(@name,\'member-container-manipulation-command:target-asset-id[0]\')]//child::a[@title=\'Add a new item (will save current edit)\']');
        this._inputTargetAssetId = this.page.locator('//input[@type="text" and @name="____mio_field____member-container-manipulation-command:target-asset-id[0]"]');
        this._expandReferenceNamePrefix = this.page.locator('//tr[contains(@name,\'member-container-manipulation-command:reference-name-prefix[0]\')]//child::a[@title=\'Add a new item (will save current edit)\']');
        this._inputMemberContainerName = this.page.locator('//input[@type="text" and @name="____mio_field____member-container-manipulation-command:member-container-name[1]"]');
        this._expandMemberContainerName = this.page.locator('//tr[contains(@name,\'member-container-manipulation-command:member-container-name[0]\')]//child::a[@title=\'Add a new item (will save current edit)\']');
        this._inputReferenceNamePrefix = this.page.locator('//input[@type="text" and @name="____mio_field____member-container-manipulation-command:reference-name-prefix[2]"]');
        this._targetAssetIdValue = this.page.locator('//td[contains(@class,"target-asset-id variable_value")]');
        this._memberContainerNameValue = this.page.locator('//td[contains(@class,"member-container-name variable_value")]');
        this._referenceNamePrefixValue = this.page.locator('//td[contains(@class,"reference-name-prefix variable_value")]');
    }

    async editTargetAssetID(assetId: string) {

        await this._expandTargetAssetId.click();
        await this.enterText(this._inputTargetAssetId, assetId);
    }

    async editMemberContainerName(memberContainerName: string) {

        await this._expandMemberContainerName.click();
        await this.enterText(this._inputMemberContainerName, memberContainerName);
    }

    async editReferenceNamePrefix(referenceNamePrefix: string) {

        await this._expandReferenceNamePrefix.click();
        await this.enterText(this._inputReferenceNamePrefix, referenceNamePrefix);
    }
}
