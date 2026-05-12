import {test} from '@playwright/test';
import {Enterprise} from '../../../../pages/enterprise/enterprise';
import {AssetProxy} from '../../../../setup/enterprise/asset';
import {FlexTestUtil} from 'flex-basepage';
import {BrowserContext, Page} from 'playwright-core';
import {BrowserUtil} from '../../../../pages/util/browserUtil';
import {EnterpriseActionProxy} from '../../../../setup/enterprise/action';
import {workflowConstants} from '../../../../setup/enterprise/data/workflowConstants'
import {WorkflowProxy} from '../../../../setup/enterprise/workflow';

let enterprise: Enterprise;
let browserObject: { browserContext: BrowserContext, page: Page };

test.beforeAll(async ({browser, request}) => {

    browserObject = await BrowserUtil.startBrowserForEnterprise(browser);
    enterprise = new Enterprise(browserObject.page);

    //update import and launch action
    await EnterpriseActionProxy.updateGeneralImportConfig(request, workflowConstants.importActionUUID, workflowConstants.mp4Assets.general.assetName);
    await EnterpriseActionProxy.updateLaunchConfigWithUUID(request, workflowConstants.launchActionUUID, workflowConstants.mp4Assets.general.uuid);
});

test.describe('General Workflow: MP4 AVC', () => {

    let placeholderId: number;

    test.beforeEach(async ({request}) => {

        // setup
        placeholderId = await AssetProxy.createMediaPlaceholder(request, workflowConstants.mediaPlaceholderName);
    });

    test('Validate general workflow launch for MP4 AVC', async () => {

        // UI actions
        // placeholderId is the ID param from the createMediaPlaceholder api call.
        await enterprise.globalSearch.goToMediaPlaceholder(placeholderId, browserObject.page);
        await enterprise.launchAction.launchWorkflow(workflowConstants.launchActionName);
        await enterprise.assetView.waitForWorkflowCompletion(browserObject.page);

        // workflow validation
        await FlexTestUtil.expect(enterprise.assetView.resultName).toHaveText('Playwright Automation General Workflow');
        await FlexTestUtil.expect(enterprise.assetView.resultStatus).toHaveText('Completed');

        // jobs and history validation
        await enterprise.assetView.verifyJobDetails(['Playwright Automation Launch Action', 'Playwright Automation Copy Action', 'Playwright Automation Rename Action', 'Playwright Automation Export Action', 'Playwright Automation Move Action', 'Playwright Automation Unarchive Action', 'Playwright Automation Archive Action', 'Playwright Automation Import Action', 'Playwright Automation Extract Technical Metadata Action', 'Playwright Automation Delete Action', 'Playwright Automation Restore Action']);

        await enterprise.verifyJobHistory([{jobIdentifier: 'File renamed to', job: 'rename'}, {
            jobIdentifier: 'Exported content',
            job: 'export'
        }, {jobIdentifier: 'Unarchived file', job: 'unarchive'}, {jobIdentifier: 'Archived file', job: 'archive'}, {jobIdentifier: 'File deleted', job: 'delete'}, {jobIdentifier: 'Restored file', job: 'restore'}]);

        // file validation
        let fileArray = await enterprise.assetView.returnFileDetails();
        await FlexTestUtil.expect(fileArray[0]).toHaveText('Original Filename');
        await FlexTestUtil.expect(fileArray[1]).toHaveText(workflowConstants.mp4Assets.general.assetName);
        await FlexTestUtil.expect(fileArray[6]).toHaveText('Current Path');
        await FlexTestUtil.expect(fileArray[7]).toContainText('s3://flex-qa1/playwrightautomation/mp4//jef_move/');

        // video format validation
        await FlexTestUtil.expect(enterprise.assetView.videoStreamInformation.nth(2)).toHaveText('Codec');
        await FlexTestUtil.expect(enterprise.assetView.videoStreamInformation.nth(3)).toHaveText(workflowConstants.mp4Assets.codecVideo);

        // audio format validation
        await FlexTestUtil.expect(enterprise.assetView.audioStreamInformation.nth(2)).toHaveText('Codec');
        await FlexTestUtil.expect(enterprise.assetView.audioStreamInformation.nth(3)).toHaveText(workflowConstants.mp4Assets.codecAudio);

        // format validation
        await FlexTestUtil.expect(enterprise.assetView.formatInformation.nth(0)).toHaveText('Format');
        await FlexTestUtil.expect(enterprise.assetView.formatInformation.nth(1)).toHaveText(workflowConstants.mp4Assets.format);

        // summary validation
        await enterprise.assetView.navigateToSummaryTab();
        await FlexTestUtil.expect(await enterprise.assetView.getChildType()).toContain('Copy');
    });

    test.afterEach(async ({request}) => {

        // Delete the workflow data
        let workflowId = await WorkflowProxy.getWorkflowIdFromAsset(request, placeholderId);
        await FlexTestUtil.expect(await WorkflowProxy.destroyWorkflow(request, workflowId)).toEqual(200);

        // Delete the created test data
        await FlexTestUtil.expect(await AssetProxy.destroyPlaceholder(request, placeholderId)).toEqual(200);
    });

    test.afterAll(async () => {

        await browserObject.browserContext.close();
    });
});
