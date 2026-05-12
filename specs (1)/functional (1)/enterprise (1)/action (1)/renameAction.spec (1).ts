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

test.describe('Create new action pluginType: Rename', () => {

    let plugin: string;
    const pluginType = 'Rename';
    const actionName = 'playwright rename action' + new Date().getTime();

    test('User Should able to Create New Rename action as Asset Rename', async () => {

        plugin = 'Asset Rename';
        const fileNameInput: string = 'playwright rename filename';
        const assetNameInput: string = 'playwright rename assetname';

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);

        await enterprise.renameAction.enableEditConfiguration();
        await enterprise.renameAction.editRenameActionConfiguration(fileNameInput, assetNameInput);
        await FlexTestUtil.expect(await enterprise.renameAction.saveButton).not.toBeVisible();

        // Call the below method to assert config details are saved successfully
        await FlexTestUtil.expect(await enterprise.renameAction.getFileNameInputValue()).toEqual(fileNameInput);
        await FlexTestUtil.expect(await enterprise.renameAction.getAssetNameInputValue()).toEqual(assetNameInput);

        await enterprise.renameAction.enableAction();
        await enterprise.renameAction.disableAction();
        await enterprise.renameAction.deleteAction();
    });

    test.afterEach(async ({request}) => {

        await EnterpriseActionProxy.clearActionData(actionName, request);
    })

    test.afterAll(async () => {

        await browserObject.browserContext.close();
    });
});
