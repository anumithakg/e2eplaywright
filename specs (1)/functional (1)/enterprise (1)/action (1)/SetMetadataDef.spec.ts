import {test} from '@playwright/test';
import {BrowserContext, Page} from 'playwright-core';
import {FlexTestUtil} from 'flex-basepage';
import {Enterprise} from '../../../../pages/enterprise/enterprise';
import {BrowserUtil} from '../../../../pages/util/browserUtil';
import {EnterpriseActionProxy} from '../../../../setup/enterprise/action';

let enterprise: Enterprise;
let browserObject: {
    browserContext: BrowserContext,
    page: Page
};
test.beforeAll(async ({browser}) => {

    browserObject = await BrowserUtil.startBrowserForEnterprise(browser);
    enterprise = new Enterprise(browserObject.page);
});
test.describe('Create new action plugin: Set Schema', () => {

    const pluginType = 'Set Meta. Def.';
    const actionName: string = 'Set Schema Action' + new Date().getTime();

    test('[FA-3273]-Verify user able to Create New action type and plugin: Set Schema', async () => {

        const plugin = 'Set Schema';
        const schemaName = 'demometadata';

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);
        await enterprise.setSchemaAction.enableEditConfiguration();

        //Add configuration details
        await enterprise.setSchemaAction.editSetMetaDefSchemaConfig(schemaName);
        await FlexTestUtil.expect(await enterprise.setSchemaAction.saveButton).not.toBeVisible();

        // Call the below method to assert config details are saved successfully
        await FlexTestUtil.expect(await enterprise.setSchemaAction.schemaNameInputValue.textContent()).toEqual(schemaName);

        // Check the set schema Action enable event, disable event,Delete event in the history tab
        await enterprise.setSchemaAction.enableAction();
        await enterprise.setSchemaAction.historyTab.click();
        await FlexTestUtil.expect(await enterprise.setSchemaAction.getRecentHistory()).toEqual(`playwright superuser enabled the action ${actionName}`);

        await enterprise.setSchemaAction.disableAction();
        await enterprise.setSchemaAction.historyTab.click();
        await FlexTestUtil.expect(await enterprise.setSchemaAction.getRecentHistory()).toEqual(`playwright superuser disabled the action ${actionName}`);

        await enterprise.setSchemaAction.deleteAction();
        await enterprise.setSchemaAction.historyTab.click();
        await FlexTestUtil.expect(await enterprise.setSchemaAction.getRecentHistory()).toEqual(`playwright superuser deleted the action ${actionName}`);
    });


    test.afterEach(async ({request}) => {

        await EnterpriseActionProxy.clearActionData(actionName, request);
    })

    test.afterAll(async () => {

        await browserObject.browserContext.close();

    });
});