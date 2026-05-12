import {test} from '@playwright/test';
import {BrowserContext, Page} from 'playwright-core';
import {Enterprise} from '../../../../pages/enterprise/enterprise';
import {BrowserUtil} from '../../../../pages/util/browserUtil';
import {EnterpriseActionProxy} from '../../../../setup/enterprise/action';
import {FlexTestUtil} from 'flex-basepage';

let enterprise: Enterprise;
let browserObject: {browserContext: BrowserContext, page: Page};

test.beforeAll(async ({browser}) => {

    browserObject = await BrowserUtil.startBrowserForEnterprise(browser);
    enterprise = new Enterprise(browserObject.page);
});

test.describe('Create new action plugin: Move', () => {

    let actionId: number;
    let plugin: string;
    const pluginType = 'Move';
    const actionName = 'playwright move action' + new Date().getTime();

    test('[FA-3201]-Verify user able to create New move action with the Plugin as Move', async () => {

        plugin = 'Move';
        const folderResource = 'Playwright Automation Folder Resource';
        const rename: boolean = true;

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        actionId = await enterprise.newAction.createNewAction(actionName, pluginType, plugin);

        await enterprise.moveAction.enableEditConfiguration();

        // Add configuration details
        await enterprise.moveAction.editMoveConfig(folderResource);
        await FlexTestUtil.expect(await enterprise.moveAction.saveButton).not.toBeVisible();

        // Call the below method to assert config details are saved successfully
        await FlexTestUtil.expect(await enterprise.moveAction.folderResourceValue.textContent()).toEqual(folderResource);
        await FlexTestUtil.expect(await enterprise.moveAction.getRenameCheckboxValue()).toEqual(rename);

        await enterprise.moveAction.enableAction();
        await enterprise.moveAction.disableAction();
        await enterprise.moveAction.deleteAction();
   });

    test('[FA-3202]-Verify user able to Create New move action with the Plugin as Move (JEF)', async () => {

        plugin = 'Move (JEF)';
        const fileProcessorResource = 'Playwright Automation Transcode Resource';
        const storageResource = 'Playwright Automation Storage Resource';

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        actionId = await enterprise.newAction.createNewAction(actionName, pluginType, plugin);

        await enterprise.jefMoveAction.enableEditConfiguration();

        // Add configuration details
        await enterprise.jefMoveAction.editJefMoveConfig(fileProcessorResource, storageResource);
        await FlexTestUtil.expect(await enterprise.jefMoveAction.saveButton).not.toBeVisible();

        // Call the below method to assert config details are saved successfully
        await FlexTestUtil.expect(await enterprise.jefMoveAction.fileProcessorResourceValue.textContent()).toEqual(fileProcessorResource);
        await FlexTestUtil.expect(await enterprise.jefMoveAction.storageResourceValue.textContent()).toEqual(storageResource);

        await enterprise.jefMoveAction.enableAction();
        await enterprise.jefMoveAction.disableAction();
        await enterprise.jefMoveAction.deleteAction();
   });

    test('[FA-3203]-Verify user able to Create New move action with the Plugin as Non-Asset Move', async () => {

        plugin = 'Non-Asset Move';
        const sourceResource = 'Playwright Automation Storage Resource';
        const itemName = 'Playwright Item Input';
        const targetResource = 'Playwright Automation Folder Resource';

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        actionId = await enterprise.newAction.createNewAction(actionName, pluginType, plugin);

        await enterprise.nonAssetMoveAction.enableEditConfiguration();

        // Add configuration details
        await enterprise.nonAssetMoveAction.editNonAssetMoveConfig(sourceResource, itemName, targetResource);
        await FlexTestUtil.expect(await enterprise.nonAssetMoveAction.saveButton).not.toBeVisible();

       // Call the below method to assert config details are saved successfully
       await FlexTestUtil.expect(await enterprise.nonAssetMoveAction.sourceResourceValue.textContent()).toEqual(sourceResource);
       await FlexTestUtil.expect(await enterprise.nonAssetMoveAction.itemNameValue.textContent()).toEqual(itemName);
       await FlexTestUtil.expect(await enterprise.nonAssetMoveAction.targetResourceValue.textContent()).toEqual(targetResource);

        await enterprise.nonAssetMoveAction.enableAction();
        await enterprise.nonAssetMoveAction.disableAction();
        await enterprise.nonAssetMoveAction.deleteAction();
    });

    test.afterEach(async ({request}) => {

        await EnterpriseActionProxy.clearActionData(actionName, request);
        await enterprise.desktop.desktopSectionTab.click();
    })

    test.afterAll(async () => {

        await browserObject.browserContext.close();
   });
});
