import {test} from '@playwright/test';
import {BrowserContext, Page} from 'playwright-core';
import {FlexTestUtil} from 'flex-basepage';
import {Enterprise} from '../../../../pages/enterprise/enterprise';
import {BrowserUtil} from '../../../../pages/util/browserUtil';
import {EnterpriseUtil} from '../../../../pages/util/enterpriseUtil';
import {constants} from '../../../../setup/enterprise/data/constants';


let enterprise: Enterprise;
let browserObject: { browserContext: BrowserContext, page: Page };

test.beforeAll(async ({browser}) => {

    browserObject = await BrowserUtil.startBrowserForEnterprise(browser);
    enterprise = new Enterprise(browserObject.page);
});

test.describe('Create new action: visibility set to Master and tenant accounts', () => {

    const actionName = 'visibletoallaact';
    const actionHeader = 'Action: visibletoallaact';
    const tableSelector = constants.actionTableSelector;
    const keyValuePairs = [{key: 'Visibility', value: 'Master Account'}, {key: 'Account', value: 'Master Account'}];
    const tenantActionName = 'visibletospecificacct';
    const tenantActionHeader = 'Action: visibletospecificacct';
    const masterKeyValuePairs = [{key: 'Visibility', value: 'playwrightsuperuser'}, {key: 'Account', value: 'Master Account'}];

    test('[FA-3234]-Verify action created in Master account with Master account visibility should be displayed in all tenant accounts ', async () => {

        await enterprise.globalSearch.navigateToSettingsTab();
        await enterprise.settings.clickActionsFromSideNavigation();
        await enterprise.settings.searchByActionName(browserObject.page, actionName);
        await FlexTestUtil.expect(await enterprise.settings.actionNameHeader.textContent()).toEqual(actionHeader);
        await EnterpriseUtil.verifyTableValues(browserObject.page, tableSelector, keyValuePairs);
    });

    test('[FA-3233]-Verify action created in Master account with Tenant Account visibility is displayed in Tenant account Actions dashboard ', async () => {

        await enterprise.globalSearch.navigateToSettingsTab();
        await enterprise.settings.clickActionsFromSideNavigation();
        await enterprise.settings.searchByActionName(browserObject.page, tenantActionName);
        await FlexTestUtil.expect(await enterprise.settings.actionNameHeader.textContent()).toEqual(tenantActionHeader);
        await EnterpriseUtil.verifyTableValues(browserObject.page, tableSelector, masterKeyValuePairs);
    });

    test.afterAll(async () => {

        await browserObject.browserContext.close();
    });
});

