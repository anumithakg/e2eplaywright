import {Locator, Page} from 'playwright-core';
import {FlexLocator, FlexTestUtil} from 'flex-basepage';
import {ActionBase} from '../actionBase';

export class Account extends ActionBase {

    private readonly _accountNameInput: Locator;
    private readonly _descriptionTextbox: Locator;
    private readonly _accountName: Locator;
    private readonly _accountErrorHeader: Locator;
    private readonly _accountErrorField: Locator;
    private readonly _hostUrl: Locator;
    private readonly _detailsTableValues: Locator;
    private readonly _descriptionValue: Locator;
    private readonly _metadataUsersLimitTextbox: Locator;
    private readonly _metadataActionsLimitTextbox: Locator;
    private readonly _metadataWorkflowLimitTextbox: Locator;
    private readonly _metadataSubaccountLimitTextbox: Locator;
    private readonly _metadataUsersLimitValue: Locator;
    private readonly _metadataActionsLimitValue: Locator;
    private readonly _metadataWorkflowLimitValue: Locator;
    private readonly _metadataSubaccountLimitValue: Locator;
    private readonly _metadataConcurrentJobLimitValue: Locator;
    private readonly _metadataConcurrentWorkflowLimitValue: Locator;
    private readonly _metadataConcurrentJobLimitTextbox: Locator;
    private readonly _metadataConcurrentWorkflowLimitTextbox: Locator;

    constructor(page: Page) {

        super(page);
        this._accountNameInput = this.page.getByTestId('account-name');
        this._accountName = this.page.getByTestId('account-name');
        this._accountErrorHeader = this.page.getByTestId('validation-panel-body').locator('p');
        this._accountErrorField = this.page.getByTestId('validation-panel-body').locator('li');
        this._hostUrl = this.page.getByTestId('account-hostname');
        this._descriptionTextbox = this.page.locator('//*[@name="description"]');
        this._descriptionValue = this.page.locator('//tr[@class="vtop"]//td[@class="breakword"]');
        this._detailsTableValues = this.page.locator('#subview_layout');
        this._metadataUsersLimitTextbox = this.page.getByTestId('accountLimits:limits:user');
        this._metadataActionsLimitTextbox = this.page.getByTestId('accountLimits:limits:action');
        this._metadataWorkflowLimitTextbox = this.page.getByTestId('accountLimits:limits:workflow-definition');
        this._metadataSubaccountLimitTextbox = this.page.getByTestId('accountLimits:limits:sub-account');
        this._metadataConcurrentJobLimitTextbox = this.page.getByTestId('accountLimits:limits:concurrent-jobs');
        this._metadataConcurrentWorkflowLimitTextbox = this.page.getByTestId('accountLimits:limits:concurrent-workflows');

        // TODO: selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3220
        this._metadataUsersLimitValue = this.page.locator('//tr[@name="accountLimits:limits[0]:user[0]"]//span[@class="value"]');
        this._metadataActionsLimitValue = this.page.locator('//tr[@name="accountLimits:limits[0]:action[1]"]//span[@class="value"]');
        this._metadataWorkflowLimitValue = this.page.locator('//tr[@name="accountLimits:limits[0]:workflow-definition[2]"]//span[@class="value"]');
        this._metadataSubaccountLimitValue = this.page.locator('//tr[@name="accountLimits:limits[0]:sub-account[3]"]//span[@class="value"]');
        this._metadataConcurrentJobLimitValue = this.page.locator('//tr[@name="accountLimits:limits[0]:concurrent-jobs[4]"]//span[@class="value"]');
        this._metadataConcurrentWorkflowLimitValue = this.page.locator('//tr[@name="accountLimits:limits[0]:concurrent-workflows[5]"]//span[@class="value"]');
    }

    get descriptionTextbox(): FlexLocator {
        return this._descriptionTextbox;
    }

    get accountErrorHeader(): FlexLocator {
        return this._accountErrorHeader;
    }

    get accountErrorField(): FlexLocator {
        return this._accountErrorField;
    }

    get hostUrl(): FlexLocator {
        return this._hostUrl;
    }

    get descriptionValue(): FlexLocator {
        return this._descriptionValue;
    }

    get metadataUsersLimitValue(): FlexLocator {
        return this._metadataUsersLimitValue;
    }

    get metadataActionsLimitValue(): FlexLocator {
        return this._metadataActionsLimitValue;
    }

    get metadataWorkflowLimitValue(): FlexLocator {
        return this._metadataWorkflowLimitValue;
    }

    get metadataSubaccountLimitValue(): FlexLocator {
        return this._metadataSubaccountLimitValue;
    }

    get metadataConcurrentJobLimitValue(): FlexLocator {
        return this._metadataConcurrentJobLimitValue;
    }

    get metadataConcurrentWorkflowLimitValue(): FlexLocator {
        return this._metadataConcurrentWorkflowLimitValue;
    }

    async createNewAccount(accountName: string) {

        await this.enterText(this._accountNameInput, accountName);
        await this.saveButton.click();
        await FlexTestUtil.expect(this._accountName).toHaveText(accountName);
        await FlexTestUtil.expect(this._hostUrl).toContainText(`${accountName}`);
    }

    async saveAccountDetails() {

        await this.saveButton.click();
        await FlexTestUtil.expect(await this._detailsTableValues).toBeVisible();
    }

    async editMetadataLimits(limitValue: number) {

        await this.metadataTab.click();
        await this.editAccount();
        await this.enterText(this._metadataUsersLimitTextbox, `${limitValue}`);
        await this.enterText(this._metadataActionsLimitTextbox, `${limitValue}`);
        await this.enterText(this._metadataWorkflowLimitTextbox, `${limitValue}`);
        await this.enterText(this._metadataSubaccountLimitTextbox, `${limitValue}`);
        await this._metadataConcurrentJobLimitTextbox.click();
        await this.enterText(this._metadataConcurrentJobLimitTextbox, `${limitValue}`);
        await this._metadataConcurrentWorkflowLimitTextbox.click();
        await this.enterText(this._metadataConcurrentWorkflowLimitTextbox, `${limitValue}`);
        await this.saveButton.click();
        await this.expandAll.click();
    }
}
