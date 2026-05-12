import {test} from '@playwright/test';
import {Enterprise} from '../../../../pages/enterprise/enterprise';
import {BrowserUtil} from '../../../../pages/util/browserUtil';
import {AssetProxy} from '../../../../setup/enterprise/asset';
import {FlexTestUtil} from 'flex-basepage';
import {BrowserContext, Page} from 'playwright-core';
import {EnterpriseActionProxy} from '../../../../setup/enterprise/action';
import {workflowConstants} from '../../../../setup/enterprise/data/workflowConstants';
import { WorkflowProxy } from '../../../../setup/enterprise/workflow';

let enterprise: Enterprise;
let browserObject: {browserContext: BrowserContext, page: Page};

test.beforeAll(async ({browser, request}) => {

    browserObject = await BrowserUtil.startBrowserForEnterprise(browser);
    enterprise = new Enterprise(browserObject.page);

    //update import and launch action
    await EnterpriseActionProxy.updateStandardImportConfig(request, workflowConstants.importActionUUID, workflowConstants.mp4Assets.standard.assetName, workflowConstants.folderResourceUUID, workflowConstants.storageResourceUUID);
    await EnterpriseActionProxy.updateLaunchConfigWithUUID(request, workflowConstants.launchActionUUID, workflowConstants.mp4Assets.standard.uuid);

});

test.describe('Standard Workflow: MP4 AVC', () => {

    let placeholderId: number;

    test.beforeEach(async ({request}) => {
        // setup
        placeholderId = await AssetProxy.createMediaPlaceholder(request, workflowConstants.mediaPlaceholderName);
   });

    test('Validate workflow launch for MP4 AVC', async ({request}) => {

        // UI actions
        // placeholderId is the ID param from the createMediaPlaceholder api call.
        await enterprise.globalSearch.goToMediaPlaceholder(placeholderId, browserObject.page);
        await enterprise.launchAction.launchWorkflow(workflowConstants.launchActionName);
        await enterprise.assetView.waitForWorkflowCompletion(browserObject.page);

        // workflow validation
        await FlexTestUtil.expect(enterprise.assetView.resultName).toHaveText('Playwright Automation Workflow');
        await FlexTestUtil.expect(enterprise.assetView.resultStatus).toHaveText('Completed');

        // jobs validation
        await enterprise.assetView.jobsTab.click();
        await enterprise.assetView.verifyJobDetails(['Playwright Automation Launch Action',
            'Playwright Automation Create Transcode Action',
            'Playwright Automation Create Proxy Action',
            'Playwright Automation Extract Audio Waveform Action',
            'Playwright Automation Extract Technical Metadata Action',
            'Playwright Automation Import Action']);

        // video format validation
        await enterprise.assetView.fileTab.click()
        await FlexTestUtil.expect(enterprise.assetView.videoStreamInformation.nth(2)).toHaveText('Codec');
        await FlexTestUtil.expect(enterprise.assetView.videoStreamInformation.nth(3)).toHaveText(workflowConstants.mp4Assets.codecVideo);

        // audio format validation
        await FlexTestUtil.expect(enterprise.assetView.audioStreamInformation.nth(2)).toHaveText('Codec');
        await FlexTestUtil.expect(enterprise.assetView.audioStreamInformation.nth(3)).toHaveText(workflowConstants.mp4Assets.codecAudio);

        // format validation
        await FlexTestUtil.expect(enterprise.assetView.formatInformation.nth(0)).toHaveText('Format');
        await FlexTestUtil.expect(enterprise.assetView.formatInformation.nth(1)).toHaveText(workflowConstants.mp4Assets.format);

        // summary validation
        await enterprise.assetView.summaryTab.click();
        let childType =await enterprise.assetView.getChildType();
        await FlexTestUtil.expect(childType).toContain('Proxy');
        await FlexTestUtil.expect(childType).toContain('Transcode');
        await FlexTestUtil.expect(enterprise.assetView.verifyPlayButton).toBeVisible();
        await FlexTestUtil.expect(enterprise.assetView.verifyPlayButton).toHaveCount(1);
   });

    test.afterEach(async ({request}) => {

        // Delete the workflow data
        let workflowId = await WorkflowProxy.getWorkflowIdFromAsset(request, placeholderId);
        await FlexTestUtil.expect(await WorkflowProxy.destroyWorkflow(request, workflowId)).toEqual(200);

        // delete the created test dataverifyChild
        await FlexTestUtil.expect(await AssetProxy.destroyPlaceholder(request, placeholderId)).toEqual(200);
   });

    test.afterAll(async () => {

        await browserObject.browserContext.close();
   });

});
