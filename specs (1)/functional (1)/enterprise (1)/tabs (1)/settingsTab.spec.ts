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

test.describe('Objects in Settings Tab in enterprise home page', () => {

    test('[FA-3254]-Verify user can able to view all the Objects under Settings tab ', async () => {

        await enterprise.globalSearch.navigateToSettingsTab();

        await FlexTestUtil.expect(enterprise.rightPanel.togglePanel.newButton).toBeVisible();
        await enterprise.rightPanel.togglePanel.newButton.click();
        await FlexTestUtil.expect(enterprise.rightPanel.togglePanel.newPanel).toBeVisible();
        await enterprise.rightPanel.togglePanel.newButton.click();
        await FlexTestUtil.expect(enterprise.rightPanel.togglePanel.newPanel).not.toBeVisible();

        await FlexTestUtil.expect(enterprise.settings.searchSettings.sideNavSearchText).toBeVisible();

        await FlexTestUtil.expect(enterprise.settings.themes.topNavThemes).toBeVisible();

        await FlexTestUtil.expect(enterprise.settings.variants.topNavVariants).toBeVisible();

        await FlexTestUtil.expect(enterprise.settings.objectTypes.topNavObjectTypes).toBeVisible();

        await FlexTestUtil.expect(enterprise.settings.workflowDefinitions.topNavWorkflowDefinitions).toBeVisible();

        await FlexTestUtil.expect(enterprise.settings.metadataDefinitions.topNavMetadataDefinitions).toBeVisible();

        await FlexTestUtil.expect(enterprise.settings.profiles.topNavProfiles).toBeVisible();

        await FlexTestUtil.expect(enterprise.settings.actions.topNavActions).toBeVisible();

        await FlexTestUtil.expect(enterprise.settings.timedActions.topNavTimedAction).toBeVisible();

        await FlexTestUtil.expect(enterprise.settings.resources.topNavResources).toBeVisible();

        await FlexTestUtil.expect(enterprise.settings.playerDefinitions.topNavPlayerDefinitions).toBeVisible();

        await FlexTestUtil.expect(enterprise.settings.taskDefinitions.topNavTaskDefinitions).toBeVisible();

        await FlexTestUtil.expect(enterprise.settings.wizards.topNavWizards).toBeVisible();

        await FlexTestUtil.expect(enterprise.settings.eventHandlers.topNavEventHandlers).toBeVisible();

        await FlexTestUtil.expect(enterprise.settings.reportDefinitions.topNavReportDefinitions).toBeVisible();

        await FlexTestUtil.expect(enterprise.settings.messageTemplates.topNavMessageTemplates).toBeVisible();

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

