import {test} from '@playwright/test';
import {BrowserContext, Page} from 'playwright-core';
import {Enterprise} from '../../../../pages/enterprise/enterprise';
import {BrowserUtil} from '../../../../pages/util/browserUtil';
import {EnterpriseActionProxy} from '../../../../setup/enterprise/action';
import {FlexTestUtil} from 'flex-basepage';

let enterprise: Enterprise;
let browserObject: {
    browserContext: BrowserContext, page: Page
};

test.beforeAll(async ({browser}) => {

    browserObject = await BrowserUtil.startBrowserForEnterprise(browser);
    enterprise = new Enterprise(browserObject.page);

});

test.describe('Creating a New user ', () => {

    let userName: string;
    let accountType: string;
    let roleType: string;
    let firstName: string;
    let lastName: string;
    let email: string;

    test.beforeEach(async () => {

        userName = 'playwright automation user' + new Date().getTime();
        accountType = 'playwrightsuperuser';
        roleType = 'playwrightsuperuser Default Role';
        firstName = 'firstName';
        lastName = 'lastName';
        email = 'user' + new Date().getTime() + '@test.com';
    });

    test('[FA-3152] - Verify User Should be able to Create a New User with mandatory details', async () => {

        // Create a user and verifying the user is created or not
        await enterprise.rightPanel.togglePanel.selectUserMenuFromTogglePanel();
        await enterprise.user.createNewUser(userName, accountType, roleType, firstName, lastName, email);
        await enterprise.user.userDetailsTab.click();

        // Check Save button to not be visible as the details are saved already
        await FlexTestUtil.expect((await enterprise.user.userNameInputValue.textContent()).trim()).toEqual(userName);
        await FlexTestUtil.expect(await enterprise.user.accountNameInputValue.textContent()).toEqual(accountType);
        await FlexTestUtil.expect(await enterprise.user.roleNameInputValue.textContent()).toEqual(roleType);
        await FlexTestUtil.expect((await enterprise.user.firstNameInputValue.textContent()).trim()).toEqual(firstName);
        await FlexTestUtil.expect((await enterprise.user.lastNameInputValue.textContent()).trim()).toEqual(lastName);
        await FlexTestUtil.expect((await enterprise.user.mailInputValue.textContent()).trim()).toEqual(email);

        // Check the user enable event, disable event,Delete event in the history tab
        await enterprise.user.enableAction();
        await enterprise.user.historyTab.click();
        await FlexTestUtil.expect(await enterprise.user.getRecentHistory()).toEqual(`playwright superuser enabled the user ${firstName} ${lastName}`);

        await enterprise.user.disableAction();
        await enterprise.user.historyTab.click();
        await FlexTestUtil.expect(await enterprise.user.getRecentHistory()).toEqual(`playwright superuser disabled the user ${firstName} ${lastName}`);

        await enterprise.user.deleteUser();
        await enterprise.user.historyTab.click();
        await FlexTestUtil.expect(await enterprise.user.getRecentHistory()).toEqual(`playwright superuser deleted the user ${firstName} ${lastName}`);
    });

    test('[FA-3153] - Verify User Should be able to Create a New User without mandatory details', async () => {

        const errorMessage = 'The following mandatory fields have not been set:';
        
        // Create a User without mandatory details and verifying the Validation Message
        await enterprise.rightPanel.togglePanel.selectUserMenuFromTogglePanel();
        await enterprise.user.saveButton.click();
        await FlexTestUtil.expect((await enterprise.user.errorMessage.textContent()).trim()).toEqual(errorMessage);
    });

    test.afterEach(async ({request}) => {

        await EnterpriseActionProxy.clearActionData(userName, request);
    })

    test.afterAll(async () => {

        await browserObject.browserContext.close();
    });
});
