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

test.describe('Create new action plugin: Import', () => {

    let actionName: string;
    const pluginType = 'Import';
    actionName = 'playwright import action' + new Date().getTime();

    test('[FA-3116]-Verify able to create New action type and plugin: Asset Folder Import', async () => {

        const plugin = 'Asset Folder Import';
        const hostName = 'playwright';
        const secret = 'playwright';
        const bucket = 'playwright s3 bucket';
        const path = '/playwright/';
        const key = 'playwright';
        const protocol = 'S3';

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);
        await enterprise.assetFolderImportAction.enableEditConfiguration();

        //Add configuration details
        await enterprise.assetFolderImportAction.editAssetFolderImportConfig(protocol, hostName, path, key, secret, bucket);

        // Check Save button to not be visible as the details are saved already
        await FlexTestUtil.expect(await enterprise.assetFolderImportAction.saveButton).not.toBeVisible();
        await FlexTestUtil.expect(await enterprise.assetFolderImportAction.protocolValue.textContent()).toEqual(protocol);
        await FlexTestUtil.expect(await enterprise.assetFolderImportAction.hostNameValue.textContent()).toEqual(hostName);
        await FlexTestUtil.expect(await enterprise.assetFolderImportAction.pathValue.textContent()).toEqual(path);
        await FlexTestUtil.expect(await enterprise.assetFolderImportAction.bucketValue.textContent()).toEqual(bucket);

        await enterprise.assetFolderImportAction.enableAction();
        await enterprise.assetFolderImportAction.disableAction();
        await enterprise.assetFolderImportAction.deleteAction();
    });

    test('[FA-3139]-Verify able to create New action type and plugin: Import Edit', async () => {

        const plugin = 'Import Edit';
        const sourceResources = 'Playwright Automation Storage Resource';
        const subFolder = 'AAF/AMA/';
        const fileName = 'TEST AMC AMA LINK UME LINK.aaf';
        const title = 'TEST AMC AMA LINK UME LINK.aaf';
        const importEditDescription = 'ImportEditDescription'


        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);
        await enterprise.importEditAction.enableEditConfiguration();

        //Add configuration details
        await enterprise.importEditAction.editImportEditConfig(sourceResources, subFolder, fileName, title, importEditDescription);

        // Check Save button to not be visible as the details are saved already
        await FlexTestUtil.expect(await enterprise.importEditAction.saveButton).not.toBeVisible();
        await FlexTestUtil.expect(await enterprise.importEditAction.sourceResourcesValue.textContent()).toEqual(sourceResources);
        await FlexTestUtil.expect(await enterprise.importEditAction.subFolderValue.textContent()).toEqual(subFolder);
        await FlexTestUtil.expect(await enterprise.importEditAction.fileNameValue.textContent()).toEqual(fileName);
        await FlexTestUtil.expect(await enterprise.importEditAction.titleValue.textContent()).toEqual(title);
        await FlexTestUtil.expect(await enterprise.importEditAction.importEditDescriptionValue.textContent()).toEqual(importEditDescription);

        await enterprise.importEditAction.enableAction();
        await enterprise.importEditAction.disableAction();
        await enterprise.importEditAction.deleteAction();

    });

    test('[FA-3117]-Verify able to create New action type and plugin: Asset Import', async () => {

        const plugin = 'Asset Import';
        const storageName = 'Playwright Automation Storage Resource';
        const PathName = 'keerthi';
        const aliasStorageName = 'Playwright Automation Storage Resource';
        const originalFileName = 'originalFile';
        const titleName = 'importAction';
        const descriptionName = 'ImportActionDescription';
        const assetOrigin = 'Import';
        const importVariant = 'ImportVariant';
        const selectMetadataDefinition = 'PlaywrightMetadata';

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);

        await enterprise.assetImportAction.enableEditConfiguration();
        await enterprise.assetImportAction.editAssetImportConfig(storageName, PathName, aliasStorageName, originalFileName, titleName, descriptionName, assetOrigin, importVariant, selectMetadataDefinition);

        // Check Save button to not be visible as the details are saved already
        await FlexTestUtil.expect(await enterprise.assetImportAction.saveButton).not.toBeVisible();
        await FlexTestUtil.expect(await enterprise.assetImportAction.sourceResourcesValue.textContent()).toEqual(storageName);
        await FlexTestUtil.expect(await enterprise.assetImportAction.sourcePathValue.textContent()).toEqual(PathName);
        await FlexTestUtil.expect(await enterprise.assetImportAction.aliasSourceResourceValue.textContent()).toEqual(aliasStorageName);
        await FlexTestUtil.expect(await enterprise.assetImportAction.originalFileNameValue.textContent()).toEqual(originalFileName);
        await FlexTestUtil.expect(await enterprise.assetImportAction.titleValue.textContent()).toEqual(titleName);
        await FlexTestUtil.expect(await enterprise.assetImportAction.descriptionValue.textContent()).toEqual(descriptionName);
        await FlexTestUtil.expect(await enterprise.assetImportAction.assetOriginValue.textContent()).toEqual(assetOrigin);
        await FlexTestUtil.expect(await enterprise.assetImportAction.importVariantValue.textContent()).toEqual(importVariant);
        await FlexTestUtil.expect(await enterprise.assetImportAction.selectMetadataDefinitionValue.textContent()).toEqual(selectMetadataDefinition);

        await enterprise.assetImportAction.enableAction();
        await enterprise.assetImportAction.disableAction();
        await enterprise.assetImportAction.deleteAction();
    });

    test('[FA-3138]-Verify able to create New action type and plugin: Import Camera Card', async () => {

        const plugin = 'Import Camera Card';
        const sourceResource = 'Playwright Automation Storage Resource';
        const subFolders = 'SpannedMedia/camera-card/TST-01RD_S001_0215CP.RDM/';
        const title = 'testCameraCard';
        const folderName = 'TST-01RD_S001_C002_021515.RDC';

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);

        await enterprise.importCameraCardAction.enableEditConfiguration();

        // Edit the configuration details
        await enterprise.importCameraCardAction.editImportCameraCardConfig(sourceResource, subFolders, title, folderName);

        // Check Save button to not be visible as the details are saved already
        await FlexTestUtil.expect(await enterprise.importCameraCardAction.saveButton).not.toBeVisible();
        await FlexTestUtil.expect(await enterprise.importCameraCardAction.sourceResourceValue.textContent()).toEqual(sourceResource);
        await FlexTestUtil.expect(await enterprise.importCameraCardAction.subFoldersValue.textContent()).toEqual(subFolders);
        await FlexTestUtil.expect(await enterprise.importCameraCardAction.titleValue.textContent()).toEqual(title);
        await FlexTestUtil.expect(await enterprise.importCameraCardAction.folderNameValue.textContent()).toEqual(folderName);

        await enterprise.importCameraCardAction.enableAction();
        await enterprise.importCameraCardAction.disableAction();
        await enterprise.importCameraCardAction.deleteAction();
    });


    test('[FA-3140]-Verify able to create New action type and plugin: Import Image Sequence', async () => {

        const plugin = 'Import Image Sequence';
        const imageSequenceStorageResource = 'Playwright Automation Storage Resource';
        const imageSequenceFolder = 'showboat';
        const firstFile = 'showboat_1936_r07.0604800.dpx';
        const frameCount = '10';
        const assetTitle = 'Image Sequence'
        const assetDescription = 'Image Sequence Description';

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();

        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);

        await enterprise.importImageSequence.enableEditConfiguration();

        await enterprise.importImageSequence.editImageSequenceConfiguration(imageSequenceStorageResource, imageSequenceFolder, firstFile, frameCount, assetTitle, assetDescription);

        // Check Save button to not be visible as the details are saved already
        await FlexTestUtil.expect(await enterprise.importImageSequence.saveButton).not.toBeVisible();

        // Call the below method to assert config details are saved successfully
        await FlexTestUtil.expect(await enterprise.importImageSequence.storageResourceValue.textContent()).toEqual(imageSequenceStorageResource)
        await FlexTestUtil.expect(await enterprise.importImageSequence.imageSequenceFolderValue.textContent()).toEqual(imageSequenceFolder);
        await FlexTestUtil.expect(await enterprise.importImageSequence.firstFileValue.textContent()).toEqual(firstFile);
        await FlexTestUtil.expect(await enterprise.importImageSequence.frameCountValue.textContent()).toEqual(frameCount);
        await FlexTestUtil.expect(await enterprise.importImageSequence.titleValue.textContent()).toEqual(assetTitle);
        await FlexTestUtil.expect(await enterprise.importImageSequence.descriptionValue.textContent()).toEqual(assetDescription);

        await enterprise.importImageSequence.enableAction();
        await enterprise.importImageSequence.disableAction();
        await enterprise.importImageSequence.deleteAction();
    });


    test.afterEach(async ({request}) => {

        await EnterpriseActionProxy.clearActionData(actionName, request);
        await enterprise.desktop.desktopSectionTab.click();

    })

    test.afterAll(async () => {

        await browserObject.browserContext.close();
    });
});

