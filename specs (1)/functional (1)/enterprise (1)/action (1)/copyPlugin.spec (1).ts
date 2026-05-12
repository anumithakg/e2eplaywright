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

test.describe('Create new action plugin: Copy Scenarios', () => {
    const pluginType = 'Copy';
    var actionName: string;
    test('[FA-3097]-Verify able to creating New action type and plugin: Copy', async () => {

        const plugin = 'Copy';
        actionName = 'playwright automation copy' + new Date().getTime();
        const folderResourceInConfiguration = 'Playwright Automation Folder Resource';
        const referenceNameInConfiguration = 'playwright copy';

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);
        await enterprise.copyAction.enableEditConfiguration();

        // add folder resource
        await enterprise.copyAction.editCopyConfig(folderResourceInConfiguration, referenceNameInConfiguration);

        // Check Save button to not be visible as the details are saved already
        await FlexTestUtil.expect(await enterprise.copyAction.saveButton).not.toBeVisible();
        await FlexTestUtil.expect(await enterprise.copyAction.folderResourceValue.textContent()).toEqual(folderResourceInConfiguration);
        await FlexTestUtil.expect(await enterprise.copyAction.referenceNameValue.textContent()).toEqual(referenceNameInConfiguration);

        await enterprise.copyAction.enableAction();
        await enterprise.copyAction.disableAction();
        await enterprise.copyAction.deleteAction();
    });

    test('[FA-3098]-Verify able to creating New action type and plugin: Copy JEF', async () => {

        const plugin = 'Copy (JEF)';
        actionName = 'playwright automation copy jef' + new Date().getTime();
        const fileProcessorResource = 'Playwright Automation File Processor Resource';
        const targetResource = 'Playwright Automation Storage Resource';
        const subPath = 'Copy';
        const referenceNameInConfiguration = 'playwright copy';

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);

        await enterprise.copyJefAction.enableEditConfiguration();
        await enterprise.copyJefAction.editCopyJefConfig(fileProcessorResource, targetResource, subPath, referenceNameInConfiguration);

        // Check Save button to not be visible as the details are saved already
        await FlexTestUtil.expect(await enterprise.copyJefAction.saveButton).not.toBeVisible();
        await FlexTestUtil.expect(await enterprise.copyJefAction.fileProcessorResourceValue.textContent()).toEqual(fileProcessorResource);
        await FlexTestUtil.expect(await enterprise.copyJefAction.referenceNameValue.textContent()).toEqual(referenceNameInConfiguration);
        await FlexTestUtil.expect(await enterprise.copyJefAction.subPathValue.textContent()).toEqual(subPath);
        await FlexTestUtil.expect(await enterprise.copyJefAction.targetResourceValue.textContent()).toEqual(targetResource);

        await enterprise.copyJefAction.enableAction();
        await enterprise.copyJefAction.disableAction();
        await enterprise.copyJefAction.deleteAction();
    });

    test.afterEach(async ({request}) => {

        await EnterpriseActionProxy.clearActionData(actionName, request);
    })

    test.afterAll(async () => {

        await browserObject.browserContext.close();
    });
});
