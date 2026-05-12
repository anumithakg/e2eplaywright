import {APIRequestContext, Locator, Page} from 'playwright-core';
import {constants} from '../../setup/enterprise/data/constants';
import {Events} from '../../setup/enterprise/events';
import {WorkflowProxy} from '../../setup/enterprise/workflow';
import {FlexTestUtil} from 'flex-basepage';

export class EnterpriseUtil {

    static async reloadResultUntilDisplay(reloadElementToClick: Locator, reloadElement: Locator, elementToCheck: Locator, page: Page) {
        for (let counter = 0; counter < constants.timeInterval; counter++) {
            if (await reloadElementToClick.isVisible()) {
                return true;
            } else {
                await page.waitForTimeout(constants.waitTimeout);
                await reloadElement.click();
                await FlexTestUtil.expect(await elementToCheck).toBeVisible();
            }
        }
        throw new Error('Expected Row not found upon waiting');
    }

    static async waitForWorkflowCompletion(page: Page, request: APIRequestContext, assetId: number) {

        const failStatus = 'Failed';
        const passStatus = 'Completed';

        for (let counter = 0; counter < constants.timeInterval; counter++) {
            let apiResponse = await WorkflowProxy.getWorkflowStatus(request, assetId)
            if (apiResponse.length > 0) {
                if (apiResponse[0].status === failStatus) {
                    throw new Error('Workflow Failed .. !!!!!');
                } else if (apiResponse[0].status === passStatus) {
                    return true;
                } else {
                    console.log('Waiting for workflow completion .. !!!!');
                    await page.waitForTimeout(constants.waitTimeout);
                    console.log('retrying .. !!!!');
                }
            }
        }
        throw new Error('Timed out and workflow status is not determined .. !!!!!');
    }

    // Method waits for specific event trigger for the user
    static async waitForEvent(page: Page, request: APIRequestContext, event: string) {

        for (let counter = 0; counter < constants.eventTimeInterval; counter++) {
            let taskArray = await Events.getEvents(request);

            if (taskArray[0].eventType === event) {
                return true;
            }
        }
        throw new Error('Expected Event not triggered for the user .. !!!!!');
    }


    static async verifyTableValues(page: Page, tableSelector: string, keyValuePairs: {
        key: string, value: string
    }[]): Promise<boolean> {
        await page.waitForSelector(tableSelector);

        const rows = await page.$$(tableSelector + ' tr');
        for (const row of rows) {
            const cells = await row.$$('td');
            for (const pair of keyValuePairs) {
                const {key, value} = pair;
                let pairMatch = false;
                for (const cell of cells) {
                    const cellText = await cell.innerText();
                    if (cellText.includes(key) && cellText.includes(value)) {
                        pairMatch = true;
                        break;
                    }
                }
                if (!pairMatch) {
                    throw new Error(` :--------MISMATCHED------: `);
                }
            }
            return true;
        }
    }
}
