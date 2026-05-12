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

test.describe('Create new action plugin: Delete Scenarios', () => {
    const pluginType = 'Delete';
    let actionName: string;

    test('[FA-3269]-Verify able to creating New action type and plugin: Delete', async () => {

        const plugin = 'Delete';
        actionName = 'playwright automation copy' + new Date().getTime();
        const folderResource = 'Playwright Automation Folder Resource';
        const vfsLocationProtocol = 'S3';
        const hostName = 's3.amazonaws.com';
        const path = '/dineshkanna/A';
        const bucket = 'flex-qa3';


        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);
        await enterprise.deleteAction.enableEditConfiguration();


        await enterprise.deleteAction.editDeleteConfig(folderResource, vfsLocationProtocol, hostName, path, bucket);

        await FlexTestUtil.expect(await enterprise.deleteAction.saveButton).not.toBeVisible();
        await FlexTestUtil.expect(await enterprise.deleteAction.folderResourceValue.textContent()).toEqual(folderResource);
        await FlexTestUtil.expect(await enterprise.deleteAction.vfsLocationProtocolValue.textContent()).toEqual(vfsLocationProtocol);
        await FlexTestUtil.expect(await enterprise.deleteAction.hostNameValue.textContent()).toEqual(hostName);
        await FlexTestUtil.expect(await enterprise.deleteAction.pathValue.textContent()).toEqual(path);
        await FlexTestUtil.expect(await enterprise.deleteAction.bucketValue.textContent()).toEqual(bucket);


        await enterprise.deleteAction.enableAction();
        await enterprise.deleteAction.disableAction();
        await enterprise.deleteAction.deleteAction();
    });

    test.afterEach(async ({request}) => {

        await EnterpriseActionProxy.clearActionData(actionName, request);
    })

    test.afterAll(async () => {

        await browserObject.browserContext.close();
    });
});