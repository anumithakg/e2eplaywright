import {APIRequestContext} from 'playwright-core';
import {EnterpriseUtilSetup} from './enterpriseUtil';
import {FlexTestUtil} from 'flex-basepage';
import {constants} from './data/constants';

export class Tasks {

    static async clearAvailableTaskList(requestContext: APIRequestContext) {

        const taskArray = await this.getTask(requestContext, 'Available');
        if (taskArray.length > 0) {
                for (const task of taskArray) {
                await FlexTestUtil.expect(await this.changeTaskStatus(requestContext, task.id, constants.actions.start)).toEqual(200);
                await FlexTestUtil.expect(await this.changeTaskStatus(requestContext, task.id, constants.actions.complete)).toEqual(200);
            }
        }
    }

    static async clearTakenTaskList(requestContext: APIRequestContext) {

        const taskArray = await this.getTask(requestContext, 'Taken');
        if (taskArray.length > 0) {
            for (const task of taskArray) {
                await FlexTestUtil.expect(await this.changeTaskStatus(requestContext, task.id, constants.actions.cancel)).toEqual(200);
            }
        }
    }

    private static async getTask(requestContext: APIRequestContext, status: string) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        return (JSON.parse(await (await requestContext.get(`/api/tasks;status=${status}`, { headers })).text()).tasks);
    }

    static async changeTaskStatus(requestContext: APIRequestContext, id: number, taskStatus: string): Promise<number> {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        const data = {
            "status": taskStatus
        };
        return (await requestContext.post(`/api/tasks/${id}/status`, { headers,data })).status();
    }
}
