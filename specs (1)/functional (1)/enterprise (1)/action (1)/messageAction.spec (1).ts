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

test.describe('Create new action plugin: Message', () => {

    let plugin: string;
    const pluginType = 'Message';
    const actionName = 'playwright JEF HTTP Message' + new Date().getTime();
                
    test('[FA-3102]-Verify User Should able to Create New Message action with the Plugin as JEF HTTP Message', async () => {

        plugin = 'JEF HTTP Message';
        const httpMethod = 'GET';
        const urlInput ='https://playwrightsuperuser.qa1.ooflex.net/';
      
        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);

        await enterprise.messageAction.enableEditConfiguration();

        // Add configuration details
        await enterprise.messageAction.editJefHttpMessageConfig(urlInput,httpMethod);
        await FlexTestUtil.expect(await enterprise.messageAction.saveButton).not.toBeVisible();

         // Call the below method to assert config details are saved successfully
         await FlexTestUtil.expect(await enterprise.messageAction.urlInputValue.textContent()).toEqual(urlInput);
         await FlexTestUtil.expect(await enterprise.messageAction.httpMethodDropdownValue.textContent()).toEqual(httpMethod);
        
        await enterprise.messageAction.enableAction();
        await enterprise.messageAction.disableAction();
        await enterprise.messageAction.deleteAction();
    });
   
    test.afterEach(async ({request}) => {

        await EnterpriseActionProxy.clearActionData(actionName, request);
    })

    test.afterAll(async () => {

        await browserObject.browserContext.close();
    });
});
