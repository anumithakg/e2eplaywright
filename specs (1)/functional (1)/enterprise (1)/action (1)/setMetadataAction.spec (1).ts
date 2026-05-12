import {test} from '@playwright/test';
import {BrowserContext, Page} from 'playwright-core';
import {FlexTestUtil} from 'flex-basepage';
import {Enterprise} from '../../../../pages/enterprise/enterprise';
import {BrowserUtil} from '../../../../pages/util/browserUtil';
import {EnterpriseActionProxy} from "../../../../setup/enterprise/action";

let enterprise: Enterprise;
let browserObject: { browserContext: BrowserContext, page: Page };

test.beforeAll(async ({browser}) => {

    browserObject = await BrowserUtil.startBrowserForEnterprise(browser);
    enterprise = new Enterprise(browserObject.page);
});

test.describe('Create new action plugin: Set Metadata Action Scenarios', () => {

    const pluginType = 'Set Metadata';
    const actionName: string = 'Set Metadata Action' + new Date().getTime();

    test('[FA-3199]-Verify user able to Create New action type and plugin: Set Metadata', async () => {

        const plugin = 'Set Metadata';
        const metadataDefinition = 'demometadata';

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);
        await enterprise.setMetadataAction.enableEditConfiguration();

        //Add configuration details
        await enterprise.setMetadataAction.editSetMetadataConfig(metadataDefinition);
        await FlexTestUtil.expect(await enterprise.setMetadataAction.saveButton).not.toBeVisible();

        // Call the below method to assert config details are saved successfully
        await FlexTestUtil.expect(await enterprise.setMetadataAction.metadataDefinitionValue.textContent()).toEqual(metadataDefinition);
     
        await enterprise.setMetadataAction.enableAction();
        await enterprise.setMetadataAction.disableAction();
        await enterprise.setMetadataAction.deleteAction();
    });

    test('[FA-3200]-Verify user able to Create New action type and plugin: Update Multiple Objects Metadata Field', async () => {

        const plugin = 'Update Multiple Objects Metadata Field';
        const metadataField = 'new-string-1';
        const metadataJson = '{new-string-1:Test123}';
        const mioObjectLookup = 'id';

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);
        await enterprise.setMetadataAction.enableEditConfiguration();

        //Add configuration details
        await enterprise.updateMultipleMetadataAction.editMultipleObjectsMetadata(metadataField, metadataJson, mioObjectLookup);
        await FlexTestUtil.expect(await enterprise.setMetadataAction.saveButton).not.toBeVisible();

        // Call the below method to assert config details are saved successfully
        await FlexTestUtil.expect(await enterprise.updateMultipleMetadataAction.metadataFieldValue.textContent()).toEqual(metadataField);
        await FlexTestUtil.expect(await enterprise.updateMultipleMetadataAction.metadataJsonValue.textContent()).toEqual(metadataJson);
        await FlexTestUtil.expect(await enterprise.updateMultipleMetadataAction.mioObjectLookupValue.textContent()).toEqual(mioObjectLookup);

        await enterprise.setMetadataAction.enableAction();
        await enterprise.setMetadataAction.disableAction();
        await enterprise.setMetadataAction.deleteAction();
    });

    test.afterEach(async ({request}) => {

        await EnterpriseActionProxy.clearActionData(actionName, request);
    })

    test.afterAll(async () => {

        await browserObject.browserContext.close();
    });
});