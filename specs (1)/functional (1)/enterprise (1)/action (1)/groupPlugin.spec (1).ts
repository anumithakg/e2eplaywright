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

test.describe('Create new action plugin: Add to group scenarios', () => {

    let actionName: string;
    const pluginType = 'Add to Group';

    test('[FA-2970]-Verify able to create New action type and plugin: Add to group', async () => {

        const plugin = 'Add to Group';
        actionName = 'playwright-automation-add-to-group-plugin-01' + new Date().getTime();
        const sourceMemberName = 'playwright source member';
        const targetAssetName = 'playwright asset-01';
        const membershipName = 'playwright member-01';

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, plugin, pluginType);

        await enterprise.addToGroupAction.enableEditConfiguration();
        await enterprise.addToGroupAction.editAddToGroupConfig(targetAssetName, membershipName, sourceMemberName);

        // Check Save button to not be visible as the details are saved already
        await FlexTestUtil.expect(await enterprise.addToGroupAction.saveButton).not.toBeVisible();
        await FlexTestUtil.expect(await enterprise.addToGroupAction.sourceMemberAssetContextValue.textContent()).toEqual(sourceMemberName);
        await FlexTestUtil.expect(await enterprise.addToGroupAction.currentAssetSourceMemberValue.textContent()).toEqual(membershipName);
        await FlexTestUtil.expect(await enterprise.addToGroupAction.targetGroupAssetContextValue.textContent()).toEqual(targetAssetName);

        await enterprise.addToGroupAction.enableAction();
        await enterprise.addToGroupAction.disableAction();
        await enterprise.addToGroupAction.deleteAction();
    });

    test('[FA-2971]-Verify able to create New action type and plugin: Add to/Create Group', async () => {

        const plugin = 'Add to/Create Group';
        const assetID = 'playwright source-member';
        const referenceNamePrefix = 'reference name';
        const groupName = 'new group';
        actionName = 'playwright-addTocreategroup-Plugin' + new Date().getTime();

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);
        await enterprise.addToCreateGroupAction.enableEditConfiguration();

        await enterprise.addToCreateGroupAction.editAddToCreateGroupConfig(groupName, referenceNamePrefix, assetID);

        // Check Save button to not be visible as the details are saved already
        await FlexTestUtil.expect(await enterprise.addToCreateGroupAction.saveButton).not.toBeVisible();
        await FlexTestUtil.expect(await enterprise.addToCreateGroupAction.groupNameValue.textContent()).toEqual(groupName);
        await FlexTestUtil.expect(await enterprise.addToCreateGroupAction.referenceNamePrefixValue.textContent()).toEqual(referenceNamePrefix);
        await FlexTestUtil.expect(await enterprise.addToCreateGroupAction.targetAssetIdValue.textContent()).toEqual(assetID);

        await enterprise.addToCreateGroupAction.enableAction();
        await enterprise.addToCreateGroupAction.disableAction();
        await enterprise.addToCreateGroupAction.deleteAction();

    });

    test.afterEach(async ({request}) => {

        await EnterpriseActionProxy.clearActionData(actionName, request);
    })

    test.afterAll(async () => {

        await browserObject.browserContext.close();
    });
});
