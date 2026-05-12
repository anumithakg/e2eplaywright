import {test} from '@playwright/test';
import {BrowserContext, Page} from 'playwright-core';
import {Enterprise} from '../../../../../pages/enterprise/enterprise';
import {BrowserUtil} from '../../../../../pages/util/browserUtil';
import {EnterpriseActionProxy} from '../../../../../setup/enterprise/action';
import {FlexTestUtil} from 'flex-basepage';

let enterprise: Enterprise;
let browserObject: { browserContext: BrowserContext, page: Page };

test.beforeAll(async ({browser}) => {

    browserObject = await BrowserUtil.startBrowserForEnterprise(browser);
    enterprise = new Enterprise(browserObject.page);

});

test.describe('Creating a New Group Object', () => {

    let groupName: string;
    let role: string;
    test.beforeEach(async () => {

        groupName = 'playwright automation Group' + new Date().getTime();
        role = 'playwrightsuperuser Default Role';
    });

    test('[FA-3156] - Verify User Should be able to Create a New Group with mandatory details', async () => {

        // Create a Group and verifying the group is created or not
        await enterprise.rightPanel.togglePanel.clickGroupMenuFromTogglePanel();
        await enterprise.newGroup.createNewGroup(groupName, role);
        await FlexTestUtil.expect((await enterprise.newGroup.groupNameInputValue.textContent()).trim()).toEqual(groupName);

        await enterprise.newGroup.enableAction();
        await enterprise.newGroup.disableAction();
        await enterprise.newGroup.deleteGroup();
    });

    test('[FA-3213]- Verify User Should able to Create a New Group without mandatory details ', async () => {

        const errorMessage = 'The following mandatory fields have not been set:';
        // Create a Group without mandatory details and verifying the Validation Message
        await enterprise.rightPanel.togglePanel.clickGroupMenuFromTogglePanel();
        await enterprise.newGroup.createNewGroupWithoutMandatoryParams(role);
        await FlexTestUtil.expect((await enterprise.newGroup.errorMessage.textContent()).trim()).toEqual(errorMessage);
    });

    test.afterEach(async ({request}) => {

        await EnterpriseActionProxy.clearActionData(groupName, request);
    })

    test.afterAll(async () => {

        await browserObject.browserContext.close();
    });
});
