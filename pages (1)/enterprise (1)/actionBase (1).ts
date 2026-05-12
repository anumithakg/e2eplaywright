import {Locator, Page} from 'playwright-core';
import {BasePageObject, FlexLocator, FlexTestUtil} from 'flex-basepage';

export class ActionBase extends BasePageObject {

    private readonly _configurationTab: Locator;
    private readonly _editIconInConfigurationTab: Locator;
    private readonly _enableButton: Locator;
    private readonly _disableButton: Locator;
    private readonly _detailsTab: Locator;
    private readonly _deleteButton: Locator;
    private readonly _popupYesButton: Locator;
    private readonly _deleteMessage: Locator;
    private readonly _saveButton: Locator;
    private readonly _configurationDetails: Locator;
    private readonly _expandAll: Locator;
    private readonly _addShortcutButton: Locator;
    private readonly _removeShortcutButton: Locator;
    private readonly _metadataTab: Locator;
    private readonly _historyTab: Locator;
    private readonly _historyText: Locator;
    private readonly _editIcon: Locator;
    private readonly _accountDetailsTab: Locator;

    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3092
        super(page);
        this._configurationTab = this.page.locator('#metadata_subview_tab');
        this._editIconInConfigurationTab = this.page.locator('//a[text()="Edit"]');
        //this._enableButton = this.page.locator('//a[text()="Enable"]');
        this._enableButton = this.page.getByTestId('enable-button');
        this._disableButton = this.page.locator('//a[text()="Disable"]');
        this._detailsTab = this.page.locator('#details_subview_tab');
        this._accountDetailsTab = this.page.locator('#account_details_subview_tab');
        this._deleteButton = this.page.locator('//a[text()="Delete"]');
        this._popupYesButton = this.page.locator('//*[@id="yes_control"]');
        this._deleteMessage = this.page.locator('//div[text()=\'This item is deleted.\']');
        this._saveButton = this.page.locator('//span[@id=\'submit_control\']//child::button[text()=\'Save\']');
        this._configurationDetails = this.page.locator('//*[@class="value"]');
        this._expandAll = this.page.locator('//a[text()="Expand All"]');
        this._addShortcutButton = this.page.locator('#add_shortcut');
        this._removeShortcutButton = this.page.locator('#remove_shortcut');
        this._metadataTab = this.page.locator('#metadata_subview_tab');
        this._historyTab = this.page.locator('#history_subview_tab');
        this._historyText = this.page.getByTestId('message');
        this._editIcon = this.page.locator('//a[@title="Edit"]');
    }

    get saveButton(): FlexLocator {
        return this._saveButton;
    }

    get configurationDetails(): FlexLocator {
        return this._configurationDetails;
    }

    get editIconInConfigurationTab(): FlexLocator {
        return this._editIconInConfigurationTab;
    }

    get expandAll(): FlexLocator {
        return this._expandAll;
    }

    get metadataTab(): FlexLocator {
        return this._metadataTab.filter({hasText: 'Metadata'});
    }

    get historyTab(): FlexLocator {
        return this._historyTab;
    }

    get deleteButton(): FlexLocator {
        return this._deleteButton;
    }

    get popupYesButton(): FlexLocator {
        return this._popupYesButton;
    }

    get deleteMessage(): FlexLocator {
        return this._deleteMessage;
    }

    async enableAction() {

        await this._enableButton.click();
        await this._popupYesButton.click();
        await FlexTestUtil.expect(this._disableButton).toBeVisible();
    }

    async disableAction() {

        await this._disableButton.click();
        await this._popupYesButton.click();
        await FlexTestUtil.expect(this._enableButton).toBeVisible();
    }

    async enableEditConfiguration() {

        await this._configurationTab.click();
        await this._editIconInConfigurationTab.click();
    }

    async deleteAction() {

        await this._deleteButton.click();
        await this._popupYesButton.click();
        await this._detailsTab.click();
        await FlexTestUtil.expect(this._deleteMessage).toBeVisible();
    }

    async getRecentHistory() {

        await FlexTestUtil.expect(await this._historyText.first()).toBeVisible();
        return await this._historyText.first().textContent();
    }

    async enableAccount() {

        await this._enableButton.click();
        await this._popupYesButton.click();
    }

    async editAccount() {

        await this._editIcon.click();
        await FlexTestUtil.expect(await this._saveButton.first()).toBeVisible();
    }

    async addToShortcutPanel() {

        await this._addShortcutButton.click();
        await FlexTestUtil.expect(this._removeShortcutButton).toBeVisible();
    }

    async removeFromShortcutPanel() {

        await this._removeShortcutButton.click();
        await FlexTestUtil.expect(this._addShortcutButton).toBeVisible();
    }

    async disableAccount() {

        await this._disableButton.click();
        await this._popupYesButton.click();
        await FlexTestUtil.expect(this._enableButton).toBeVisible();
    }

    async deleteAccount() {

        await this._deleteButton.click();
        await this._popupYesButton.click();
        await this._accountDetailsTab.click();
        await FlexTestUtil.expect(this._deleteMessage).toBeVisible();
    }
}
