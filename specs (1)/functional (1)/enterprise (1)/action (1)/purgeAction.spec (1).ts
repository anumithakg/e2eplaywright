import {test} from '@playwright/test';
import {BrowserContext, Page} from 'playwright-core';
import {FlexTestUtil} from 'flex-basepage';
import {Enterprise} from '../../../../pages/enterprise/enterprise';
import {BrowserUtil} from '../../../../pages/util/browserUtil';
import {EnterpriseActionProxy} from '../../../../setup/enterprise/action';

let enterprise: Enterprise;
let browserObject: { browserContext: BrowserContext, page: Page };

test.beforeAll(async ({browser}) => {

    browserObject = await BrowserUtil.startBrowserForEnterprise(browser);
    enterprise = new Enterprise(browserObject.page);
});

test.describe('Create new action plugin: purge scenarios', () => {

    let actionId: number;
    const actionName = 'Playwright Automation Purge'+ new Date().getTime();
    const pluginType = 'Purge';

    test('[FA-3205]-Verify User should able to Create New action type and plugin: Purge', async () => {

        const plugin = 'Purge';
        const traverseChildren: boolean = true;
        
        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        actionId = await enterprise.newAction.createNewAction(actionName, pluginType, plugin);

        await enterprise.purgeAction.enableEditConfiguration();
        await enterprise.purgeAction.editTraverseChildrenConfig(traverseChildren);

        // Check Save button to not be visible as the details are saved already
        await FlexTestUtil.expect(await enterprise.purgeAction.saveButton).not.toBeVisible();

        // Call the below method to assert config details are saved successfully
        await FlexTestUtil.expect(await enterprise.purgeAction.getTraverseChildren()).toEqual(traverseChildren);

        await enterprise.purgeAction.enableAction();
        await enterprise.purgeAction.disableAction();
        await enterprise.purgeAction.deleteAction();
    });

    test('[FA-3204]-Verify User Should able to Create New purge action as Non-Asset Purge', async () => {

        const plugin = 'Non-Asset Purge';
        const sourceResource = 'Playwright Automation Storage Resource';
        const itemNameInput = 'playwrightsuperuser';

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);

        await enterprise.nonAssetPurgeAction.enableEditConfiguration();

        //Add configuration details
        await enterprise.nonAssetPurgeAction.editNonAssetPurgeConfig(sourceResource,itemNameInput);
        await FlexTestUtil.expect(await enterprise.nonAssetPurgeAction.saveButton).not.toBeVisible();

       // Call the below method to assert config details are saved successfully
        await FlexTestUtil.expect(await enterprise.nonAssetPurgeAction.sourceResourceInputValue.textContent()).toEqual(sourceResource);
        await FlexTestUtil.expect(await enterprise.nonAssetPurgeAction.itemNameInputValue.textContent()).toEqual(itemNameInput);

        await enterprise.nonAssetPurgeAction.enableAction();
        await enterprise.nonAssetPurgeAction.disableAction();
        await enterprise.nonAssetPurgeAction.deleteAction();
    });

    test.afterEach(async ({request}) => {

        await EnterpriseActionProxy.clearActionData(actionName, request);
    })

    test.afterAll(async () => {

        await browserObject.browserContext.close();
    });
});
