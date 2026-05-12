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

test.describe('Create a Wizard Action', () => {

    const pluginType = 'External Wizard Task';
    const expression = 'True';
    const wizardName = 'playwright automation wizard' + new Date().getTime();
    const urlInput = 'https://createWizardUrl.com/';
    const displayTitleBar: boolean = true;

    test('[FA-3176]-Verify able to create a Wizard plugin as External Wizard Task (Stand-alone)', async ({page}) => {

        // Create a External Wizard and verify the created event
        await enterprise.rightPanel.togglePanel.clickWizardMenuFromTogglePanel();
        await enterprise.newWizard.createExternalWizard(wizardName, pluginType, expression);

        //Navigate to configuration Tab
        await enterprise.wizardAction.enableEditConfiguration();

        //Add configuration details
        await enterprise.wizardAction.editExternalWizardConfig(urlInput, displayTitleBar);
        await FlexTestUtil.expect(await enterprise.wizardAction.urlInputValue.textContent()).toEqual(urlInput);
        await FlexTestUtil.expect(await enterprise.wizardAction.getDisplayTitleStatus()).toEqual(displayTitleBar);

        await enterprise.wizardAction.enableAction();
        await enterprise.wizardAction.disableAction();
        await enterprise.wizardAction.deleteAction();
    });

    test.afterEach(async ({request}) => {

        await EnterpriseActionProxy.clearActionData(wizardName, request);
    })

    test.afterAll(async () => {

        await browserObject.browserContext.close();
    });
});
