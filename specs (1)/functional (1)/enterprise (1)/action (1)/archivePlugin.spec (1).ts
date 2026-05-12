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

test.describe('Create new action plugin: Archive', () => {

    let plugin: string;
    const pluginType = 'Archive';
    const actionName = 'playwright Archive' + new Date().getTime();

    test('[FA-3238]-Verify User Should able to Create New Archive action with the Plugin as Archive', async () => {

        plugin = 'Archive';
        const folderResource = 'Playwright Automation Folder Resource';

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);

        await enterprise.archiveAction.enableEditConfiguration();

        // Add configuration details
        await enterprise.archiveAction.editArchiveConfig(folderResource);
        await FlexTestUtil.expect(await enterprise.archiveAction.saveButton).not.toBeVisible();

        // Call the below method to assert config details are saved successfully
        await FlexTestUtil.expect(await enterprise.archiveAction.folderResourceInputValue.textContent()).toEqual(folderResource);

        await enterprise.archiveAction.enableAction();
        await enterprise.archiveAction.disableAction();
        await enterprise.archiveAction.deleteAction();
    });

    test('[FA-3238]-Verify User Should able to Create New Archive action with the Plugin as RioBroker Archive', async () => {

        plugin = 'RioBroker Archive';
        const rioBrokerURL = 'https://10.13.125.21:5050/';
        const trustSelfSigned: boolean = true;
        const rioBrokerUsername = 'spectra';
        const rioBrokerPassword = 'Password';
        const brokerName = 'rio_test_broker';
        const flexBasePath = 's3://flex-qa1/';
        const rioBrokerBasePath = 'endpoint://flex-qa1/';
        const PFR: boolean = true;

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);

        // Enable Action's Configuration
        await enterprise.rioBrokerArchive.enableEditConfiguration();

        // Add configuration details
        await enterprise.rioBrokerArchive.editRioBrokerArchiveConfig(rioBrokerURL, trustSelfSigned, rioBrokerUsername, rioBrokerPassword, brokerName, flexBasePath, rioBrokerBasePath, PFR);
        await FlexTestUtil.expect(await enterprise.rioBrokerArchive.saveButton).not.toBeVisible();

        // Call the below method to assert config details are saved successfully
        await FlexTestUtil.expect(await enterprise.rioBrokerArchive.rioBrokerURLInputValue.textContent()).toEqual(rioBrokerURL);
        await FlexTestUtil.expect(await enterprise.rioBrokerArchive.trustSelfSignedValue()).toEqual(trustSelfSigned);
        await FlexTestUtil.expect(await enterprise.rioBrokerArchive.rioBrokerUsernameInputValue.textContent()).toEqual(rioBrokerUsername);
        await FlexTestUtil.expect(await enterprise.rioBrokerArchive.brokerNameInputValue.textContent()).toEqual(brokerName);
        await FlexTestUtil.expect(await enterprise.rioBrokerArchive.flexBasePathInputValue.textContent()).toEqual(flexBasePath);
        await FlexTestUtil.expect(await enterprise.rioBrokerArchive.rioBrokerBasePathInputValue.textContent()).toEqual(rioBrokerBasePath);
        await FlexTestUtil.expect(await enterprise.rioBrokerArchive.getindexPFRValue()).toEqual(PFR);

        await enterprise.rioBrokerArchive.enableAction();
        await enterprise.rioBrokerArchive.disableAction();
        await enterprise.rioBrokerArchive.deleteAction();
    });

    test('[FA-3239]-Verify User Should able to Create New Archive action with the Plugin as Cloud Archive', async ({page}) => {

        plugin = 'Cloud Archive';
        const transcodeResource = 'Playwright Automation Transcode Resource';
        const archiveTierTypes = 'STANDARD';
        const archiveMediaFiles: boolean = true;

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);

        await enterprise.cloudArchiveAction.enableEditConfiguration();

        // Add configuration details
        await enterprise.cloudArchiveAction.editCloudArchiveConfig(transcodeResource,archiveTierTypes,archiveMediaFiles);
        await FlexTestUtil.expect(await enterprise.cloudArchiveAction.saveButton).not.toBeVisible();

        // Call the below method to assert config details are saved successfully
        await FlexTestUtil.expect(await enterprise.cloudArchiveAction.fileProcessorResourceInputValue.textContent()).toEqual(transcodeResource);
        await FlexTestUtil.expect(await enterprise.cloudArchiveAction.archiveTierInputValue.textContent()).toEqual(archiveTierTypes);
        await FlexTestUtil.expect(await enterprise.cloudArchiveAction.getArchiveMediaFiles()).toEqual(archiveMediaFiles);

        await enterprise.cloudArchiveAction.enableAction();
        await enterprise.cloudArchiveAction.disableAction();
        await enterprise.cloudArchiveAction.deleteAction();
    });

    test('[FA-3240]-Verify User Should able to Create New Archive action with the Plugin as DIVA Archive', async () => {

        plugin = 'DIVA Archive';
        const externalResource = 'Diva Archive Resource';
        const objectName = 'Object_Name';
        const objectCategory = 'Object_Category';
        const sourceName = 'ftp';
        const mediaName = 'default';

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);

        await enterprise.divaArchiveAction.enableEditConfiguration();

        // Add configuration details
        await enterprise.divaArchiveAction.editDivArchiveConfig(externalResource, objectName, objectCategory, sourceName, mediaName);
        await FlexTestUtil.expect(await enterprise.divaArchiveAction.saveButton).not.toBeVisible();

        // Call the below method to assert config details are saved successfully
        await FlexTestUtil.expect(await enterprise.divaArchiveAction.externalResourceInputValue.textContent()).toEqual(externalResource);
        await FlexTestUtil.expect(await enterprise.divaArchiveAction.objectNameInputValue.textContent()).toEqual(objectName);
        await FlexTestUtil.expect(await enterprise.divaArchiveAction.sourceNameInputValue.textContent()).toEqual(sourceName);
        await FlexTestUtil.expect(await enterprise.divaArchiveAction.mediaNameInputValue.textContent()).toEqual(mediaName);

        await enterprise.divaArchiveAction.enableAction();
        await enterprise.divaArchiveAction.disableAction();
        await enterprise.divaArchiveAction.deleteAction();
    });

    test.afterEach(async ({request}) => {

        await EnterpriseActionProxy.clearActionData(actionName, request);
        await enterprise.desktop.desktopSectionTab.click();
    })

    test.afterAll(async () => {

        await browserObject.browserContext.close();
    });
});
