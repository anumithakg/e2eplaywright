import {APIRequestContext} from 'playwright-core';
import {EnterpriseUtilSetup} from './enterpriseUtil';
import {constants} from './data/constants';
import {FlexTestUtil} from 'flex-basepage';

export class WorkflowProxy {

    static async launchWorkflowApi(requestContext: APIRequestContext, placeholderId: number, workflowId: number) {
        const launchWorkflowResponseStatus = await WorkflowProxy.launchWorkflow(requestContext, placeholderId, workflowId);
        console.log(launchWorkflowResponseStatus.body())
        await FlexTestUtil.expect(launchWorkflowResponseStatus.status()).toEqual(201);
    }

    static async getWorkflowStatus(requestContext: APIRequestContext, placeholderId: number): Promise<string> {
        const workflowStatusResponse = await WorkflowProxy.getWorkflowRunStatus(requestContext, placeholderId);
        // Assuming map single workflow to a placeholder
        return JSON.parse(await workflowStatusResponse.text()).workflows;
    }

    private static async getWorkflowRunStatus(requestContext: APIRequestContext, placeholderId: number) {
        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        return await requestContext.get(`/api/assets/${placeholderId}/workflows`, {headers});
    }

    private static async launchWorkflow(requestContext: APIRequestContext, placeholderId: number, workflowId: number) {
        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        const data = {
            'definitionId': workflowId,
            'assetId': placeholderId
        };
        return (await requestContext.post('/api/workflows', {headers, data}));
    }

    static async getWorkflowIdFromAsset(requestContext: APIRequestContext, placeholderId: number): Promise<string> {
        const workflowStatusResponse = await WorkflowProxy.getWorkflowInstanceFromAsset(requestContext, placeholderId);

        // Assuming map single workflow to a placeholder
        await FlexTestUtil.expect(JSON.parse(await workflowStatusResponse.text()).workflows).not.toHaveLength(0);
        return JSON.parse(await workflowStatusResponse.text()).workflows[0].id;
    }

    private static async getWorkflowInstanceFromAsset(requestContext: APIRequestContext, placeholderId: number) {
        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        return (await requestContext.get(`/api/assets/${placeholderId}/workflows`, {headers}));
    }

    static async destroyWorkflow(requestContext: APIRequestContext, workflowId: number) {
        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        const data = {
            "action": constants.actions.delete
        };
        return (await requestContext.post(`/api/workflows/${workflowId}/actions`, {headers, data})).status();
    }
}
