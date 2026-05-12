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

test.describe('Create new action plugin: Permission', () => {

    let plugin: string;
    const pluginType = 'Permission';
    const actionName = 'playwright add or Remove Acl action' + new Date().getTime();

    test('[FA-3261]-Verify User able to create New Action type and plugin: Add ACl', async () => {

        plugin = 'Add ACL';
        const targetGroupList = 'newgrp';
        const targetUserList = 'superuser';

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);
        await enterprise.permissionAction.enableEditConfiguration();

        await enterprise.permissionAction.editAclConfigGroup(targetGroupList);
        await enterprise.permissionAction.editAclConfigUser(targetUserList);

        await FlexTestUtil.expect(await enterprise.permissionAction.saveButton).not.toBeVisible();
        await FlexTestUtil.expect(await enterprise.permissionAction.listGroupValue.textContent()).toEqual(targetGroupList);
        await FlexTestUtil.expect(await enterprise.permissionAction.listUserValue.textContent()).toContain(targetUserList);

        await enterprise.permissionAction.enableAction();
        await enterprise.permissionAction.disableAction();
        await enterprise.permissionAction.deleteAction();
    });

    test('[FA-3262]-Verify User able to create New Action type and plugin: Remove ACL', async () => {

        plugin = 'Remove ACL';
        const targetGroupList = 'newgrp';
        const targetUserList = 'superuser';

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);
        await enterprise.permissionAction.enableEditConfiguration();

        await enterprise.permissionAction.editAclConfigGroup(targetGroupList);
        await enterprise.permissionAction.editAclConfigUser(targetUserList);

        await FlexTestUtil.expect(await enterprise.permissionAction.saveButton).not.toBeVisible();
        await FlexTestUtil.expect(await enterprise.permissionAction.listGroupValue.textContent()).toEqual(targetGroupList);
        await FlexTestUtil.expect(await enterprise.permissionAction.listUserValue.textContent()).toContain(targetUserList);

        await enterprise.permissionAction.enableAction();
        await enterprise.permissionAction.disableAction();
        await enterprise.permissionAction.deleteAction();
    });


    test.afterEach(async ({request}) => {

        await EnterpriseActionProxy.clearActionData(actionName, request);
    })

    test.afterAll(async () => {

        await browserObject.browserContext.close();
    });
});