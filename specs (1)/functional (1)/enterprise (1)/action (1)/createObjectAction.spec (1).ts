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

test.describe('Create new action plugin: Create Object Scenarios', () => {

    const pluginType = 'Create Object';
    var actionName: string;

    test('[FA-3228]-Verify able to create New action type and plugin: Create TAR', async () => {

        const plugin = 'Create Tar';
        actionName = 'playwright automation Create Object' + new Date().getTime();
        const transcodeResource = 'Playwright Automation Transcode Resource';
        const folderResource = 'Playwright Automation Folder Resource';
        const fileNamePrefix = 'playwright';
        const batchSize:number = 5;

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);
        await enterprise.createTarAction.enableEditConfiguration();

        //Add configuration details
        await enterprise.createTarAction.editTarConfig(transcodeResource, folderResource, fileNamePrefix, batchSize);

        // Check Save button to not be visible as the details are saved already
        await FlexTestUtil.expect(await enterprise.copyAction.saveButton).not.toBeVisible();
        await FlexTestUtil.expect(await enterprise.createTarAction.fileProcessorResourceInputValue.textContent()).toEqual(transcodeResource);
        await FlexTestUtil.expect(await enterprise.createTarAction.targetResourceInputValue.textContent()).toEqual(folderResource);
        await FlexTestUtil.expect(await enterprise.createTarAction.fileNamePrefixInputValue.textContent()).toEqual(fileNamePrefix);
        await FlexTestUtil.expect(Number(await enterprise.createTarAction.batchSizeInputValue.textContent())).toEqual(batchSize);

        await enterprise.createTarAction.enableAction();
        await enterprise.createTarAction.disableAction();
        await enterprise.createTarAction.deleteAction();
    });

    test('[FA-3231]-Verify able to create New action type and plugin: Un-Tar', async () => {

        const plugin = 'Un-Tar';
        actionName = 'playwright automation Create Object' + new Date().getTime();
        const transcodeResource = 'Playwright Automation Transcode Resource';
        const folderResource = 'Playwright Automation Folder Resource';
        const folderName = 'UntarTest';
        const indexNumber:number = 0;

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);
        await enterprise.unTarAction.enableEditConfiguration();

        // Add configuration details
        await enterprise.unTarAction.editUnTarConfig(transcodeResource, folderResource, folderName, indexNumber);

        // Check Save button to not be visible as the details are saved already
        await FlexTestUtil.expect(await enterprise.copyAction.saveButton).not.toBeVisible();
        await FlexTestUtil.expect(await enterprise.unTarAction.fileProcessorResourceInputValue.textContent()).toEqual(transcodeResource);
        await FlexTestUtil.expect(await enterprise.unTarAction.targetResourceInputValue.textContent()).toEqual(folderResource);
        await FlexTestUtil.expect(await enterprise.unTarAction.folderNameInputValue.textContent()).toEqual(folderName);
        await FlexTestUtil.expect(Number(await enterprise.unTarAction.startIndexInputValue.textContent())).toEqual(indexNumber);

        await enterprise.unTarAction.enableAction();
        await enterprise.unTarAction.disableAction();
        await enterprise.unTarAction.deleteAction();
    });

    test('[FA-3227]-Verify able to create New action type and plugin: Create Placeholder Asset', async () => {

        const plugin = 'Create Placeholder Asset';
        actionName = 'playwright automation Create Object' + new Date().getTime();
        const objectName = 'Create Placeholder Asset';
        const assetOrigin = 'Ingest';

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);
        await enterprise.createPlaceholderAsset.enableEditConfiguration();

        //Add configuration details
        await enterprise.createPlaceholderAsset.ediCreatePlaceholderConfig(objectName, assetOrigin);

        // Check Save button to not be visible as the details are saved already
        await FlexTestUtil.expect(await enterprise.createPlaceholderAsset.saveButton).not.toBeVisible();
        await FlexTestUtil.expect(await enterprise.createPlaceholderAsset.objectNameInputValue.textContent()).toEqual(objectName);
        await FlexTestUtil.expect(await enterprise.createPlaceholderAsset.assetOriginInputValue.textContent()).toEqual(assetOrigin);

        await enterprise.createPlaceholderAsset.enableAction();
        await enterprise.createPlaceholderAsset.disableAction();
        await enterprise.createPlaceholderAsset.deleteAction();
    });

    test('[FA-3229]-Verify able to create New action type and plugin: Create User Defined Object', async () => {

        const plugin = 'Create User Defined Object';
        actionName = 'playwright automation Create Object' + new Date().getTime();
        const name = 'Create User Defined Object';
        const udo = 'udoparent';
        const variableName = 'udoparent';

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);
        await enterprise.createUserDefinedObject.enableEditConfiguration();

        //Add configuration details
        await enterprise.createUserDefinedObject.editCreateUserDefinedObjectConfig(name, udo, variableName);

        // Check Save button to not be visible as the details are saved already
        await FlexTestUtil.expect(await enterprise.createUserDefinedObject.saveButton).not.toBeVisible();
        await FlexTestUtil.expect(await enterprise.createUserDefinedObject.objectNameInputValue.textContent()).toEqual(name);
        await FlexTestUtil.expect(await enterprise.createUserDefinedObject.objectTypeInputValue.textContent()).toEqual(udo);
        await FlexTestUtil.expect(await enterprise.createUserDefinedObject.objectVariableNameInputValue.textContent()).toEqual(variableName);

        await enterprise.createUserDefinedObject.enableAction();
        await enterprise.createUserDefinedObject.disableAction();
        await enterprise.createUserDefinedObject.deleteAction();
    });

    test.afterEach(async ({request}) => {

        await EnterpriseActionProxy.clearActionData(actionName, request);
        await enterprise.desktop.desktopSectionTab.click();
    })

    test.afterAll(async () => {

        await browserObject.browserContext.close();
    });
});
