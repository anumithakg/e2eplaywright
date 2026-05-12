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

test.describe('Create new action plugin: Deliver scenarios', () => {

    let actionName: string;
    const pluginType = 'Deliver';
    actionName = 'playwright automation Deliver plugin' + new Date().getTime();

    test('[FA-3272]-Verify User able to create New action type and plugin: Aspera Console Deliver', async () => {

        const plugin = 'Aspera Console Deliver';
        const sourceUserName = 'SourceUserName';
        const sourcePassword = 'SourcePassword';
        const sourcePath = 'TestingSoucePath';
        const destinationUser = 'DestinationUser';
        const destinationPassword = 'DestinationPassword';

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);
        await enterprise.asperaConsoleDeliver.enableEditConfiguration();

        // Add configuration details
        await enterprise.asperaConsoleDeliver.editAsperaConsoleDeliverConfig(sourceUserName, sourcePassword, sourcePath, destinationUser, destinationPassword);

        // Check Save button to not be visible as the details are saved already
        await FlexTestUtil.expect(await enterprise.asperaConsoleDeliver.saveButton).not.toBeVisible();
        await FlexTestUtil.expect(await enterprise.asperaConsoleDeliver.sourceUserNameValue.textContent()).toEqual(sourceUserName);
        await FlexTestUtil.expect(await enterprise.asperaConsoleDeliver.sourcePasswordValue).toBeHidden();
        await FlexTestUtil.expect(await enterprise.asperaConsoleDeliver.sourcePathValue.textContent()).toEqual(sourcePath);
        await FlexTestUtil.expect(await enterprise.asperaConsoleDeliver.destinationUserValue.textContent()).toEqual(destinationUser);
        await FlexTestUtil.expect(await enterprise.asperaConsoleDeliver.destinationPasswordValue).toBeHidden();

        await enterprise.asperaConsoleDeliver.enableAction();
        await enterprise.asperaConsoleDeliver.disableAction();
        await enterprise.asperaConsoleDeliver.deleteAction();
    });

    test.afterEach(async ({request}) => {
        await EnterpriseActionProxy.clearActionData(actionName, request);
    })

    test.afterAll(async () => {
        await browserObject.browserContext.close();
    });
});