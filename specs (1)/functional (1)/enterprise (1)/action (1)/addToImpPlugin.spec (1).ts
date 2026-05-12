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

test.describe('Create new action plugin: Add to member container scenarios', () => {

    let actionName: string;
    const pluginType = 'Add to IMP';
    actionName = 'playwright automation add to imp plugin' + new Date().getTime();

    test('[FA-3096]-Verify able to create New action type and plugin: Add to member container', async () => {

        const plugin = 'Add to Member Container';
        const sourceMemberName = 'playwright source member';
        const targetAssetName = 'playwright asset-01';
        const membershipName = 'playwright member-01';

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();

        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);
        await enterprise.addToMemberContainerAction.enableEditConfiguration();

        // add target group asset context
        await enterprise.addToMemberContainerAction.editTargetAssetMemberContext(targetAssetName);

        // add source member asset context
        await enterprise.addToMemberContainerAction.editSourceMemberAssetContext(sourceMemberName);

        // add current asset source member
        await enterprise.addToMemberContainerAction.editCurrentAssetSourceMember(membershipName);
        await enterprise.addToMemberContainerAction.saveButton.click();
        await enterprise.addToMemberContainerAction.expandAll.click();

        await FlexTestUtil.expect(await enterprise.addToMemberContainerAction.saveButton).not.toBeVisible();
        await FlexTestUtil.expect(await enterprise.addToMemberContainerAction.sourceMemberAssetValue.textContent()).toEqual(sourceMemberName);
        await FlexTestUtil.expect(await enterprise.addToMemberContainerAction.currentAssetSourceMemberValue.textContent()).toEqual(membershipName);
        await FlexTestUtil.expect(await enterprise.addToMemberContainerAction.targetAssetMemberContainerValue.textContent()).toEqual(targetAssetName);

        await enterprise.addToMemberContainerAction.enableAction();
        await enterprise.addToMemberContainerAction.disableAction();
        await enterprise.addToMemberContainerAction.deleteAction();
    });

    test('[FA-3096]-Verify able to create New action type and plugin: Add to/Create Member Container', async () => {

        const plugin = 'Add to/Create Member Container';
        const targetAssetId = '123456';
        const ContainerMemberName = 'playwright container member';
        const referenceNamePrefix = 'reference';

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);
        await enterprise.addToCreateMemberContainerAction.enableEditConfiguration();

        //add target group asset context
        await enterprise.addToCreateMemberContainerAction.editTargetAssetID(targetAssetId);

        //add source member asset context
        await enterprise.addToCreateMemberContainerAction.editMemberContainerName(ContainerMemberName);

        //add current asset source member
        await enterprise.addToCreateMemberContainerAction.editReferenceNamePrefix(referenceNamePrefix);
        await enterprise.addToCreateMemberContainerAction.saveButton.click();
        await enterprise.addToCreateMemberContainerAction.expandAll.click();

        await FlexTestUtil.expect(await enterprise.addToCreateMemberContainerAction.saveButton).not.toBeVisible();
        await FlexTestUtil.expect(await enterprise.addToCreateMemberContainerAction.targetAssetIdValue.textContent()).toEqual(targetAssetId);
        await FlexTestUtil.expect(await enterprise.addToCreateMemberContainerAction.memberContainerNameValue.textContent()).toEqual(ContainerMemberName);
        await FlexTestUtil.expect(await enterprise.addToCreateMemberContainerAction.referenceNamePrefixValue.textContent()).toEqual(referenceNamePrefix);

        await enterprise.addToCreateMemberContainerAction.enableAction();
        await enterprise.addToCreateMemberContainerAction.disableAction();
        await enterprise.addToCreateMemberContainerAction.deleteAction();
    });


    test.afterEach(async ({request}) => {

        await EnterpriseActionProxy.clearActionData(actionName, request);
    })

    test.afterAll(async () => {

        await browserObject.browserContext.close();
    });
});
