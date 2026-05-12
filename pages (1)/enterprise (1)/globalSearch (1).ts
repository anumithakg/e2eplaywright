import {Locator, Page} from 'playwright-core';
import {BasePageObject, FlexLocator, FlexTestUtil} from 'flex-basepage';
import {EnterpriseUtil} from '../util/enterpriseUtil';

export class GlobalSearch extends BasePageObject {

    private readonly _globalSearchText: Locator;
    private readonly _globalSearchIcon: Locator;
    private readonly _searchResults: Locator;
    private readonly _paginatorText: Locator;
    private readonly _saveSearchButton: Locator;
    private readonly _settingsTab: Locator;
    private readonly _searchSettingsHeader: Locator;
    private readonly _adminTab: Locator;
    private readonly _administrationHeader: Locator;
    private readonly _accessTab: Locator;
    private readonly _accessHeader: Locator;

    constructor(page: Page) {

        super(page);
        this._globalSearchText = this.page.getByTestId("global_search_text");
        this._globalSearchIcon = this.page.getByTestId("global_nav_search_control");
        this._paginatorText = this.page.getByTestId('down-pointer');
        this._saveSearchButton = this.page.getByTestId("global_search_save_control");
        this._searchResults = this.page.getByTestId("table-data-ID ");
        // TODO: data-e2e to be added for the locator: https://dalet.atlassian.net/browse/FA-3220
        this._settingsTab = this.page.locator('//*[@id="settings_section_tab"]/b/span');
        this._searchSettingsHeader = this.page.locator("//h1[@class='breakword' and text()='Search Settings']");
        this._adminTab = this.page.locator('//*[@id="admin_section_tab"]/b/span');
        this._administrationHeader = this.page.locator("//h1[@class='breakword' and text()='Administration']");
        this._accessTab = this.page.locator("//*[@id='access_section_tab']");
        this._accessHeader = this.page.locator("//h1[@class='breakword' and text()='Search Accounts, Users, Groups & Roles']");
    }

    get globalSearchText(): FlexLocator {
        return this._globalSearchText;
    }

    get globalSearchIcon(): FlexLocator {
        return this._globalSearchIcon;
    }

    get searchResults(): FlexLocator {
        return this._searchResults;
    }

    get paginatorText(): FlexLocator {
        return this._paginatorText;
    }

    get saveSearchButton(): FlexLocator {
        return this._saveSearchButton;
    }

    async goToMediaPlaceholder(placeholderId: number, page: Page) {
        await this._globalSearchText.isVisible();
        await this.enterText(this._globalSearchText, `${placeholderId}`);
        await this._globalSearchIcon.click();
        await EnterpriseUtil.reloadResultUntilDisplay(this._searchResults, this._globalSearchIcon, this._saveSearchButton, page)
        await this._searchResults.click();
    }

    async navigateToSettingsTab() {
        await FlexTestUtil.expect(await this._globalSearchText).toBeVisible();
        await FlexTestUtil.expect(this._settingsTab).toBeVisible();
        await this._settingsTab.click();
        await FlexTestUtil.expect(this._searchSettingsHeader).toBeVisible();
    }

    async navigateToAdminTab() {
        await FlexTestUtil.expect(await this._globalSearchText).toBeVisible();

        await FlexTestUtil.expect(this._adminTab).toBeVisible();
        await this._adminTab.click();
        await FlexTestUtil.expect(this._administrationHeader).toBeVisible();
    }

    async navigateToAccessTab() {
        await FlexTestUtil.expect(await this._globalSearchText).toBeVisible();

        await FlexTestUtil.expect(this._accessTab).toBeVisible();
        await this._accessTab.click();
        await FlexTestUtil.expect(this._accessHeader).toBeVisible();
    }
}
