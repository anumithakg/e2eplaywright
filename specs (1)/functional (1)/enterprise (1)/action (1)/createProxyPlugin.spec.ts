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

test.describe('Create new action plugin: Create Proxy scenarios', () => {

    let actionName: string;
    const pluginType = 'Create Proxy';
    actionName = 'playwright automation Create Proxy plugin' + new Date().getTime();

    test('[FA-3226]-Verify User able to create New action type and plugin: Create Proxy (FSP)', async () => {

        const plugin = 'Create Proxy (FSP)';
        const transcodeResource = 'Playwright Automation Transcode Resource';
        const transcodeProfile = 'Playwright Automation MP4 Profile';
        const outputFolderResource = 'Playwright Automation Folder Resource';

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);
        await enterprise.createProxyFsp.enableEditConfiguration();

        // Add configuration details
        await enterprise.createProxyFsp.editCreateProxyFSPConfig(transcodeResource, transcodeProfile, outputFolderResource);

        // Check Save button to not be visible as the details are saved already
        await FlexTestUtil.expect(await enterprise.createProxyFsp.saveButton).not.toBeVisible();
        await FlexTestUtil.expect(await enterprise.createProxyFsp.transcodeResourceValue.textContent()).toEqual(transcodeResource);
        await FlexTestUtil.expect(await enterprise.createProxyFsp.transcodeProfileValue.textContent()).toEqual(transcodeProfile);
        await FlexTestUtil.expect(await enterprise.createProxyFsp.outputFolderResourceValue.textContent()).toEqual(outputFolderResource);

        await enterprise.createProxyFsp.enableAction();
        await enterprise.createProxyFsp.disableAction();
        await enterprise.createProxyFsp.deleteAction();
    });

    test('[FA-3224]-Verify User able to create New action type and plugin: Create Composition Proxy', async () => {

        const plugin = 'Create Composition Proxy';
        const transcodeResource = 'Playwright Automation Transcode Resource';
        const transcodeProfile = 'Playwright Automation MP4 Profile';
        const outputFolderResource = 'Playwright Automation Folder Resource';

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);
        await enterprise.createCompositionProxy.enableEditConfiguration();

        // Add configuration details
        await enterprise.createCompositionProxy.editCompositionProxyConfig(transcodeResource, transcodeProfile, outputFolderResource);

        // Check Save button to not be visible as the details are saved already
        await FlexTestUtil.expect(await enterprise.createCompositionProxy.saveButton).not.toBeVisible();
        await FlexTestUtil.expect(await enterprise.createCompositionProxy.transcodeResourceValue.textContent()).toEqual(transcodeResource);
        await FlexTestUtil.expect(await enterprise.createCompositionProxy.transcodeProfileValue.textContent()).toEqual(transcodeProfile);
        await FlexTestUtil.expect(await enterprise.createCompositionProxy.outputFolderResourceValue.textContent()).toEqual(outputFolderResource);
        
        await enterprise.createCompositionProxy.enableAction();
        await enterprise.createCompositionProxy.disableAction();
        await enterprise.createCompositionProxy.deleteAction();
    });

    test('[FA-3225]-Verify User able to create New action type and plugin: Segmented Proxy', async () => {

        const plugin = 'Segmented Proxy';
        const transcodeResource = 'Playwright Automation Transcode Resource';
        const outputFolderResource = 'Playwright Automation Folder Resource';
        const videoAssetID = 'videoAssetIds';
        const audioAssetID = 'audioAssetIds';
        const inputFileType = 'FMP4_HLS';
        const outputFileType = 'fmp4 HLS'

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);
        await enterprise.segmentedProxy.enableEditConfiguration();

        // Add configuration details
        await enterprise.segmentedProxy.editSegmentedProxyConfig(transcodeResource, outputFolderResource, videoAssetID, audioAssetID, inputFileType);

        // Check Save button to not be visible as the details are saved already
        await FlexTestUtil.expect(await enterprise.segmentedProxy.saveButton).not.toBeVisible();
        await FlexTestUtil.expect(await enterprise.segmentedProxy.transcodeResourceValue.textContent()).toEqual(transcodeResource);
        await FlexTestUtil.expect(await enterprise.segmentedProxy.videoAssetIDsValue.textContent()).toEqual(videoAssetID);
        await FlexTestUtil.expect(await enterprise.segmentedProxy.audioAssetIDsValue.textContent()).toEqual(audioAssetID);
        await FlexTestUtil.expect(await enterprise.segmentedProxy.outputFolderResourceValue.textContent()).toEqual(outputFolderResource);
        await FlexTestUtil.expect(await enterprise.segmentedProxy.outputTypeValue.textContent()).toEqual(outputFileType);
        
        await enterprise.segmentedProxy.enableAction();
        await enterprise.segmentedProxy.disableAction();
        await enterprise.segmentedProxy.deleteAction();
    });

    test.afterEach(async ({request}) => {

        await EnterpriseActionProxy.clearActionData(actionName, request);
        await enterprise.desktop.desktopSectionTab.click();
    })

    test.afterAll(async () => {
        await browserObject.browserContext.close();
    });
});