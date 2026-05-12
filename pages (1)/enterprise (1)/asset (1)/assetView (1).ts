import {Locator, Page} from 'playwright-core';
import {BasePageObject, FlexLocator, FlexTestUtil} from 'flex-basepage';
import {EnterpriseUtil} from '../../util/enterpriseUtil';
import {expect} from '@playwright/test';

export class AssetView extends BasePageObject {

    private readonly _workflowsTab: Locator;
    private readonly _jobsTab: Locator;
    private readonly _status: Locator;
    private readonly _verifyPlayButton: Locator;
    private readonly _summaryTab: Locator;
    private readonly _verifyChild: Locator;
    private readonly _formatInformation: Locator;
    private readonly _fileTab: Locator;
    private readonly _videoStreamInformation: Locator;
    private readonly _audioStreamInformation: Locator;
    private readonly _resultName: Locator;
    private readonly _workflowStatus: Locator;
    private readonly _jobStatus: Locator;
    private readonly _fileInformation: Locator;
    private readonly _childType: Locator;
    private readonly _paginatorIcon: Locator;
    private readonly _editSummary: Locator;
    private readonly _jobResultsLabel: Locator;
    private readonly _fileTable: Locator;

    get jobsTab(): FlexLocator {
        return this._jobsTab;
   }

    get verifyPlayButton(): FlexLocator {
        return this._verifyPlayButton;
   }

    get summaryTab(): FlexLocator {
        return this._summaryTab;
   }

    get fileTab(): FlexLocator {
        return this._fileTab;
   }

    get videoStreamInformation(): FlexLocator {
        return this._videoStreamInformation;
   }

    get audioStreamInformation(): FlexLocator {
        return this._audioStreamInformation;
   }

    get formatInformation(): FlexLocator {
        return this._formatInformation;
   }

    get resultName(): FlexLocator {
        return this._resultName;
   }

    get resultStatus(): FlexLocator {
        return this._workflowStatus;
   }

    get childType(): FlexLocator {
        return this._childType;
   }


    constructor(page: Page) {

        super(page);
        //TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3088
        this._workflowsTab = this.page.getByTestId("workflows_subview_tab");
        this._summaryTab = this.page.getByTestId("summary_subview_tab");
        this._fileTab = this.page.getByTestId("details_subview_tab");
        this._jobsTab = this.page.getByTestId("jobs_subview_tab");
        this._status = this.page.getByTestId("table-data-Status table-data-statusfilter ").locator('.yui-dt-liner');
        this._verifyPlayButton = this.page.frameLocator("#iframe_asset_preview").getByTestId("play_video");
        this._verifyChild = this.page.getByTestId("table-data-Child_Type table-data-childtype ").locator('.yui-dt-liner');
        this._resultName = this.page.getByTestId("table-data-Name table-data-namefilter ").locator('.yui-dt-liner');
        this._workflowStatus = this.page.getByTestId("table-data-Status table-data-statusfilter ").locator('.yui-dt-liner');
        this._jobStatus = this.page.getByTestId('table-data-Status table-data-status ').locator('.yui-dt-liner');
        this._fileInformation = this.page.locator('//table[@id="asset_file_info"]//child::td');
        this._videoStreamInformation = this.page.getByTestId('vedio-stream-info-table').locator('td');
        this._audioStreamInformation = this.page.getByTestId('audio-stream-information-table').locator('td');
        this._formatInformation = this.page.getByTestId('format-information-table').locator('td')
        this._fileTable = this.page.locator('#asset_file_info');
        this._childType = this.page.getByTestId("table-data-yui-dt3966-th-Child_Type yui-dt3966-th-childtype ");
        this._editSummary = this.page.locator('#edit_summary');
        this._jobResultsLabel = this.page.locator('//span[contains(@id,"results-report")]');
        this._paginatorIcon = this.page.getByTestId('down-pointer');
   }

    // Below function to check job status assuming same media asset and placeholder not used for multiple workflows.
    async verifyJobDetails(expectedJob: string[]) {

        await this._jobsTab.click();
        await FlexTestUtil.expect(await this._jobResultsLabel).toBeVisible();
        let jobCount = await this._resultName.count();
        let jobArray: string[] = new Array();

        // validate expected job list from spec is matching the count from jobs tab.
        await FlexTestUtil.expect(jobCount).toEqual(expectedJob.length);

        // add the job names to an array.
        for (let counter = 0; counter < jobCount; counter++) {
            await jobArray.push(`${await this._resultName.nth(counter).textContent()}`);
            await FlexTestUtil.expect(this._jobStatus.nth(counter)).toHaveText('Completed');
       }

        // sort the arrays and verify if entries are matching the expected list.
        await expect(jobArray.sort()).toEqual(expectedJob.sort());

   }

    async navigateToSummaryTab() {

        await this._summaryTab.click();
        await FlexTestUtil.expect(await this._editSummary).toBeVisible();
   }

    async returnFileDetails() {

        await this._fileTab.click();
        await FlexTestUtil.expect(await this._fileTable).toBeVisible();
        let fileCount = await this._fileInformation.count();
        let fileArray: Locator[] = new Array();

        // TODO open issue with automation account for delete and restore actions, can be validated once fixed. - https://dalet.atlassian.net/browse/FLEX-66370
        for (let counter = 0; counter < fileCount; counter++) {
            await fileArray.push(await this._fileInformation.nth(counter));
       }
        return fileArray;
   }

    async waitForWorkflowCompletion(page: Page) {

        await this._workflowsTab.click();
        await EnterpriseUtil.reloadResultUntilDisplay(this._status.filter({hasText: "Completed"}), this._workflowsTab, this._paginatorIcon, page);
   }

    /**
     * get the job count in the job tab after you wait for it
     */
    async waitAndGetJobCountInJobTab() {

        await this._jobsTab.click();
        await FlexTestUtil.expect(await this._jobResultsLabel).toBeVisible();
        return await this._resultName.count();
   }

    async getChildType() {

        await FlexTestUtil.expect(await this._paginatorIcon).toBeVisible();
        let childCount = await this._verifyChild.count();
        let childArray: string[] = new Array();
        for (let counter = 0; counter < childCount; counter++) {
            await childArray.push(await this._verifyChild.nth(counter).textContent());
       }
        return childArray;
   }
}
