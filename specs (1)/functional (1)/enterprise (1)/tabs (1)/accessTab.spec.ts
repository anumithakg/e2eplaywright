import {test} from '@playwright/test';
import {BrowserContext, Page} from 'playwright-core';
import {FlexTestUtil} from 'flex-basepage';
import {Enterprise} from '../../../../pages/enterprise/enterprise';
import {BrowserUtil} from '../../../../pages/util/browserUtil';

let enterprise: Enterprise;
let browserObject: { browserContext: BrowserContext, page: Page };

test.beforeAll(async ({browser}) => {

    browserObject = await BrowserUtil.startBrowserForEnterprise(browser);
    enterprise = new Enterprise(browserObject.page);
});

test.describe('Objects in Access Tab in enterprise home page', () => {

    test('[FA-3255]-Verify user can able to view all the Objects under Access tab ', async () => {

        await enterprise.globalSearch.navigateToAccessTab();

        await FlexTestUtil.expect(enterprise.access.topNavBody).toBeVisible();

        await enterprise.access.searchTextControlButton.click();

        await FlexTestUtil.expect(enterprise.rightPanel.togglePanel.newButton).toBeVisible();
        await enterprise.rightPanel.togglePanel.newButton.click();
        await FlexTestUtil.expect(enterprise.rightPanel.togglePanel.newPanel).toBeVisible();
        await enterprise.rightPanel.togglePanel.newButton.click();
        await FlexTestUtil.expect(enterprise.rightPanel.togglePanel.newPanel).not.toBeVisible();

        await FlexTestUtil.expect(enterprise.access.searchAccess.sideNavSearchAccess).toBeVisible();

        await FlexTestUtil.expect(enterprise.access.advanced.sideNavSearchOptionLink).toBeVisible();

        await FlexTestUtil.expect(enterprise.access.accounts.topNavAccounts).toBeVisible();

        await FlexTestUtil.expect(enterprise.access.users.topNavUsers).toBeVisible();

        await FlexTestUtil.expect(enterprise.access.groups.topNavGroups).toBeVisible();

        await FlexTestUtil.expect(enterprise.access.workspaces.topNavWorkspaces).toBeVisible();

        await FlexTestUtil.expect(enterprise.access.roles.topNavRoles).toBeVisible();

        await FlexTestUtil.expect(enterprise.access.quotas.topNavQuotas).toBeVisible();


        await enterprise.rightPanel.shortcutPanel.shortcutDropdown.click();
        await FlexTestUtil.expect(enterprise.rightPanel.shortcutPanel.shortcutsTable).toBeVisible();
        await enterprise.rightPanel.shortcutPanel.shortcutDropdown.click();
        await FlexTestUtil.expect(enterprise.rightPanel.shortcutPanel.shortcutsTable).not.toBeVisible();

        await enterprise.rightPanel.following.followButton.click();
        await FlexTestUtil.expect(enterprise.rightPanel.following.followTable).toBeVisible();
        await enterprise.rightPanel.following.followButton.click();
        await FlexTestUtil.expect(enterprise.rightPanel.following.followTable).not.toBeVisible();

        await enterprise.rightPanel.savedSearches.sideNavSearchesButton.click();
        await FlexTestUtil.expect(enterprise.rightPanel.savedSearches.sideNavSavedSearchesTable).toBeVisible();
        await enterprise.rightPanel.savedSearches.sideNavSearchesButton.click();
        await FlexTestUtil.expect(enterprise.rightPanel.savedSearches.sideNavSavedSearchesTable).not.toBeVisible();

        await enterprise.rightPanel.recentItems.recentItemsButton.click();
        await FlexTestUtil.expect(enterprise.rightPanel.recentItems.recentItemsTable).toBeVisible();
        await enterprise.rightPanel.recentItems.recentItemsButton.click();
        await FlexTestUtil.expect(enterprise.rightPanel.recentItems.recentItemsTable).not.toBeVisible();


    });

    test.afterAll(async () => {

        await browserObject.browserContext.close();
    });
});

