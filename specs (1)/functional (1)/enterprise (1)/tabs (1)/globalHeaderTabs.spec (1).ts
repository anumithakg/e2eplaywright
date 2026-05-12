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

test.describe('Tabs in enterprise home page', () => {

    test('[FA-3247]-Verify user able to view all the tabs in center of the enterprise home page', async () => {

        await FlexTestUtil.expect(enterprise.desktop.desktopSectionTab).toBeVisible();
        await FlexTestUtil.expect(enterprise.assets.assetsSectionTab).toBeVisible();
        await FlexTestUtil.expect(enterprise.players.playersSectionTab).toBeVisible();
        await FlexTestUtil.expect(enterprise.tasks.tasksSectionTab).toBeVisible();
        await FlexTestUtil.expect(enterprise.jobs.jobsSectionTab).toBeVisible();
        await FlexTestUtil.expect(enterprise.workflows.workflowsSectionTab).toBeVisible();
        await FlexTestUtil.expect(enterprise.resources.resourcesSectionTab).toBeVisible();
    });

    test('[FA-3248]-Verify user able to view all the tabs in right side of the enterprise home page', async () => {

        await FlexTestUtil.expect(enterprise.settings.settingsSectionTab).toBeVisible();
        await FlexTestUtil.expect(enterprise.access.accessSectionTab).toBeVisible();
        await FlexTestUtil.expect(enterprise.admin.adminSectionTab).toBeVisible();
    });

    test.afterAll(async () => {

        await browserObject.browserContext.close();
    });
});

