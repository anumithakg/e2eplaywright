import {test} from '@playwright/test';
import {BrowserContext, Page} from 'playwright-core';
import {Enterprise} from '../../../../pages/enterprise/enterprise';
import {BrowserUtil} from '../../../../pages/util/browserUtil';
import {EnterpriseActionProxy} from '../../../../setup/enterprise/action';
import {FlexTestUtil} from 'flex-basepage';

let enterprise: Enterprise;
let browserObject: { browserContext: BrowserContext, page: Page };

test.beforeAll(async ({browser}) => {

    browserObject = await BrowserUtil.startBrowserForEnterprise(browser);
    enterprise = new Enterprise(browserObject.page);
});

test.describe('Create new action pluginType: Checksum', () => {

    let plugin: string;
    const pluginType = 'Checksum';
    const actionName = 'playwright checksum action' + new Date().getTime();

    test('[FA-3271]-Verify User able to create New action type and plugin: Checksum', async () => {

        plugin = 'Checksum';
        const fileProcessor: string = 'file-processor';
        const algorithm: string = 'MD5';

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);

        await enterprise.checksum.enableEditConfiguration();
        await enterprise.checksum.editChecksumActionConfig(fileProcessor, algorithm);
        await FlexTestUtil.expect(await enterprise.checksum.saveButton).not.toBeVisible();

        // Call the below method to assert config details are saved successfully
        await FlexTestUtil.expect(await enterprise.checksum.fileProcessorResourceValue.textContent()).toEqual(fileProcessor);
        await FlexTestUtil.expect(await enterprise.checksum.algorithmValue.textContent()).toEqual(algorithm);

        await enterprise.checksum.enableAction();
        await enterprise.checksum.disableAction();
        await enterprise.checksum.deleteAction();
    });

    test.afterEach(async ({request}) => {

        await EnterpriseActionProxy.clearActionData(actionName, request);
    })

    test.afterAll(async () => {

        await browserObject.browserContext.close();
    });
});
