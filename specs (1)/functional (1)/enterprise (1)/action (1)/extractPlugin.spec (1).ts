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

test.describe('Create new action plugin: Extract scenarios', () => {

    let actionName: string;
    const pluginType = 'Extract';
    actionName = 'Playwright Extract Plugin' + new Date().getTime();

    test('[FA-3125]-Verify able to create New action type and plugin: Audio Waveform', async () => {

        const plugin = 'Audio Waveform';
        const transcodeResource = 'Playwright Automation Transcode Resource';

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);

        await enterprise.extactAudioWaveform.enableEditConfiguration();

        // select transcode resource
        await enterprise.extactAudioWaveform.editAudioWaveformConfig(transcodeResource);

        // Check Save button to not be visible as the details are saved already
        await FlexTestUtil.expect(await enterprise.extactAudioWaveform.saveButton).not.toBeVisible();
        await FlexTestUtil.expect(await enterprise.extactAudioWaveform.transcodeResourceValue.textContent()).toEqual(transcodeResource);

        await enterprise.extactAudioWaveform.enableAction();
        await enterprise.extactAudioWaveform.disableAction();
        await enterprise.extactAudioWaveform.deleteAction();
    });

    test('[FA-3130]-Verify create New action type and plugin: Encode Subtitle', async () => {

        const plugin = 'Encode Subtitle';
        const requireAssetCreation: boolean = true;
        const encodeFolderResource = 'Playwright_FR';
        const encodeFormat = 'SRT';
        const encodeReferenceName = 'EncodeSubtitleReference';
        const encodeBaseLocationProtocol = 'FILE';
        const baseLocationPath = '/flex/flex-enterprise/storage/media/playwright/';
        const encodeTargetLocationProtocol = 'FILE';
        const targetLocationPath = '/flex/flex-enterprise/storage/media/playwright/';

        await enterprise.rightPanel.togglePanel.clickActionMenuFromTogglePanel();
        await enterprise.newAction.createNewAction(actionName, pluginType, plugin);

        await enterprise.encodeSubtitle.enableEditConfiguration();
        await enterprise.encodeSubtitle.editEncodeSubtitleConfig(requireAssetCreation, encodeFolderResource, encodeFormat, encodeReferenceName, encodeBaseLocationProtocol, baseLocationPath, encodeTargetLocationProtocol, targetLocationPath);

        // Check Save button to not be visible as the details are saved already
        await FlexTestUtil.expect(await enterprise.encodeSubtitle.saveButton).not.toBeVisible();
        await FlexTestUtil.expect(await enterprise.encodeSubtitle.encodeFolderResourceValue.textContent()).toEqual(encodeFolderResource);
        await FlexTestUtil.expect(await enterprise.encodeSubtitle.encodeFormatValue.textContent()).toEqual(encodeFormat);
        await FlexTestUtil.expect(await enterprise.encodeSubtitle.encodeReferenceNameValue.textContent()).toEqual(encodeReferenceName);
        await FlexTestUtil.expect(await enterprise.encodeSubtitle.getRequireAssetCreationValue()).toEqual(requireAssetCreation);
        await FlexTestUtil.expect(await enterprise.encodeSubtitle.baseLocationPathValue.textContent()).toEqual(baseLocationPath);
        await FlexTestUtil.expect(await enterprise.encodeSubtitle.encodeBaseLocationProtocolValue.textContent()).toEqual(encodeBaseLocationProtocol);
        await FlexTestUtil.expect(await enterprise.encodeSubtitle.targetLocationPathValue.textContent()).toEqual(targetLocationPath);
        await FlexTestUtil.expect(await enterprise.encodeSubtitle.encodeTargetLocationProtocolValue.textContent()).toEqual(encodeTargetLocationProtocol);

        await enterprise.encodeSubtitle.enableAction();
        await enterprise.encodeSubtitle.disableAction();
        await enterprise.encodeSubtitle.deleteAction();
    });


    test.afterEach(async ({request}) => {

        await EnterpriseActionProxy.clearActionData(actionName, request);
    })

    test.afterAll(async () => {

        await browserObject.browserContext.close();
    });
});
