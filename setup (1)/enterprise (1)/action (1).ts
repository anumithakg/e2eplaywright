import {APIRequestContext} from 'playwright-core';
import {EnterpriseUtilSetup} from './enterpriseUtil';
import {constants} from './data/constants';
import {FlexTestUtil} from 'flex-basepage';

export class EnterpriseActionProxy {

    static async destroyAction(requestContext: APIRequestContext, actionId: number) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        const data = {
            'action': constants.actions.delete
        }
        return (await requestContext.post(`api/actions/${actionId}/actions`, {headers, data})).status();
    }

    //considering the standard workflow will use copy file option in the update import config
    static async updateStandardImportConfig(requestContext: APIRequestContext, actionUUID: string, assetName: string, folderResourceUUID: string, storageResourceUUID: string) {

        //considering uuid returns one action in the response, retrieving action[0].id
        const actionId = await this.getActionId(requestContext, actionUUID);

        //considering uuid returns one storage resource in the response, retrieving resources[0].id
        const storageResourceId = JSON.parse(await (await this.getResourceId(requestContext, storageResourceUUID)).text()).resources[0].id;

        //considering uuid returns one folder resource in the response, retrieving resources[0].id
        const folderResourceId = JSON.parse(await (await this.getResourceId(requestContext, folderResourceUUID)).text()).resources[0].id;

        const updateConfigResponse = await this.updateImportConfigStandardWorkflow(requestContext, actionId, assetName, folderResourceId, storageResourceId);
        await FlexTestUtil.expect(updateConfigResponse).toEqual(200);
    }

    static async updateGeneralImportConfig(requestContext: APIRequestContext, actionUUID: string, assetName: string) {

        //considering uuid returns one action in the response, retrieving action[0].id
        const actionId = await this.getActionId(requestContext, actionUUID);
        const updateConfigResponse = await this.updateImportConfigGeneralWorkflow(requestContext, actionId, assetName);
        await FlexTestUtil.expect(updateConfigResponse).toEqual(200);
    }

    static async updatePlayableAssetImportConfig(requestContext: APIRequestContext, actionUUID: string, assetName: string, folderResourceUUID: string, storageResourceUUID: string, assetTitle: string) {

        //considering uuid returns one action in the response, retrieving action[0].id
        const actionId = await this.getActionId(requestContext, actionUUID);

        //considering uuid returns one storage resource in the response, retrieving resources[0].id
        const storageResourceId = JSON.parse(await (await this.getResourceId(requestContext, storageResourceUUID)).text()).resources[0].id;

        //considering uuid returns one folder resource in the response, retrieving resources[0].id
        const folderResourceId = JSON.parse(await (await this.getResourceId(requestContext, folderResourceUUID)).text()).resources[0].id;

        const updateConfigResponse = await this.updateImportConfigPlayableAssetWorkflow(requestContext, actionId, assetName, folderResourceId, storageResourceId, assetTitle);
        await FlexTestUtil.expect(updateConfigResponse).toEqual(200);
    }

    static async updateSubtitleAssetImportConfig(requestContext: APIRequestContext, actionUUID: string, assetName: string, folderResourceUUID: string, storageResourceUUID: string, assetTitle: string) {

        //considering uuid returns one action in the response, retrieving action[0].id
        const actionId = await this.getActionId(requestContext, actionUUID);

        //considering uuid returns one storage resource in the response, retrieving resources[0].id
        const storageResourceId = JSON.parse(await (await this.getResourceId(requestContext, storageResourceUUID)).text()).resources[0].id;

        //considering uuid returns one folder resource in the response, retrieving resources[0].id
        const folderResourceId = JSON.parse(await (await this.getResourceId(requestContext, folderResourceUUID)).text()).resources[0].id;

        const updateConfigResponse = await this.updateImportConfigSubtitleAssetWorkflow(requestContext, actionId, assetName, folderResourceId, storageResourceId, assetTitle);
        await FlexTestUtil.expect(updateConfigResponse).toEqual(200);
    }

    static async updateLaunchConfigWithUUID(requestContext: APIRequestContext, actionUUID: string, workflowDefinitionUUID: string) {

        //considering uuid returns one action in the response, retrieving action[0].id
        const actionId = await this.getActionId(requestContext, actionUUID);

        //considering uuid returns one workflowdefinition in the response, retrieving workflowDefinitions[0].id
        const workflowDefinitionId = Number(JSON.parse(await (await this.getworkflowDefinitionId(requestContext, workflowDefinitionUUID)).text()).workflowDefinitions[0].id);

        const updateConfigResponse = await this.updateLaunchConfig(requestContext, workflowDefinitionId, actionId);
        await FlexTestUtil.expect(updateConfigResponse).toEqual(200);
    }

    static async getActionId(requestContext: APIRequestContext, actionUUID: string) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        return Number(JSON.parse(await (await requestContext.get(`api/actions;uuid=${actionUUID}`, {headers})).text()).actions[0].id);
    }

    static async getResourceId(requestContext: APIRequestContext, resourceUUID: string) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        return (await requestContext.get(`api/resources;uuid=${resourceUUID}`, {headers}));
    }

    static async updateModifyRelationshipConfig(requestContext: APIRequestContext, actionUUID: string, assetId: number) {

        const actionId = await this.getActionId(requestContext, actionUUID);
        await this.updateModifyRelationshipConfigForCaption(requestContext, actionId, assetId)
    }

    static async getworkflowDefinitionId(requestContext: APIRequestContext, workflowDefinitionUUID: string) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        return (await requestContext.get(`api/workflowDefinitions;uuid=${workflowDefinitionUUID}`, {headers}));
    }

    static async clearActionData(actionName: string, request: APIRequestContext) {

        let actionResponse = await EnterpriseActionProxy.getActionByName(request, actionName);
        if (actionResponse.length === 1) {
            await FlexTestUtil.expect(await EnterpriseActionProxy.destroyAction(request, actionResponse[0].id)).toEqual(200);
            console.log(`${actionName} data cleared!!`);
        } else {
            console.log(`${actionName} data cleared!!`);
        }
    }

    static async getActionByName(requestContext: APIRequestContext, actionName: string): Promise<any> {

        const getActionResponse = await EnterpriseActionProxy.searchActionByName(requestContext, actionName);
        return JSON.parse(await getActionResponse.text()).actions;
    }

    static async purgeAsset(requestContext: APIRequestContext, actionId: number, assetId: number): Promise<any> {

        const purgeAssetResponse = await EnterpriseActionProxy.runPurgeAction(requestContext, actionId, assetId);
        return purgeAssetResponse;
    }

    private static async updateImportConfigStandardWorkflow(requestContext: APIRequestContext, actionId: number, assetName: string, folderResourceId: number, storageResourceId: number) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        const data = {
            'source-file': {
                'source': {
                    'source-storage-resource': {
                        'storage-resource': {
                            'name': 'Playwright Automation Storage Resource'
                        }, 'sub-path': {
                            'value': `/${assetName}`, 'isExpression': false
                        }
                    }
                }, 'copy-file': {
                    'copy-target-storage-resource': {
                        'id': `${storageResourceId}`
                    }, 'copy-target-resource': {
                        'id': `${folderResourceId}`
                    }
                }
            }, 'asset-details': {
                'title': {
                    'value': 'Playwright Automation Workflow', 'isExpression': false
                }, 'asset-origin': {
                    'value': 'IMPORT', 'isExpression': false
                }
            }
        }
        return (await requestContext.put(`api/actions/${actionId}/configuration`, {headers, data})).status();
    }

    private static async updateImportConfigGeneralWorkflow(requestContext: APIRequestContext, actionId: number, assetName: string) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        const data = {
            'source-file': {
                'source': {
                    'source-storage-resource': {
                        'storage-resource': {
                            'name': 'Playwright Automation Storage Resource'
                        }, 'sub-path': {
                            'value': `/${assetName}`, 'isExpression': false
                        }
                    }
                }
            }, 'asset-details': {
                'title': {
                    'value': 'Playwright Automation Workflow', 'isExpression': false
                }, 'asset-origin': {
                    'value': 'IMPORT', 'isExpression': false
                }
            }
        }
        return (await requestContext.put(`api/actions/${actionId}/configuration`, {headers, data})).status();
    }

    private static async updateImportConfigPlayableAssetWorkflow(requestContext: APIRequestContext, actionId: number, assetName: string, folderResourceId: number, storageResourceId: number, assetTitle: string) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        const data = {
            'source-file': {
                'source': {
                    'source-storage-resource': {
                        'storage-resource': {
                            'name': 'Playwright Automation Storage Resource'
                        }, 'sub-path': {
                            'value': `/${assetName}`, 'isExpression': false
                        }
                    }
                }, 'copy-file': {
                    'copy-target-storage-resource': {
                        'id': `${storageResourceId}`
                    }, 'copy-target-resource': {
                        'id': `${folderResourceId}`
                    }
                }
            }, 'asset-details': {
                'title': {
                    'value': `${assetTitle}`, 'isExpression': false
                }, 'asset-origin': {
                    'value': 'IMPORT', 'isExpression': false
                }
            }
        }
        return (await requestContext.put(`api/actions/${actionId}/configuration`, {headers, data})).status();
    }

    private static async updateImportConfigSubtitleAssetWorkflow(requestContext: APIRequestContext, actionId: number, assetName: string, folderResourceId: number, storageResourceId: number, assetTitle: string) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        const data = {
            'source-file': {
                'source': {
                    'source-storage-resource': {
                        'storage-resource': {
                            'name': 'Playwright Automation Storage Resource'
                        }, 'sub-path': {
                            'value': `/${assetName}`, 'isExpression': false
                        }
                    }
                }, 'copy-file': {
                    'copy-target-storage-resource': {
                        'id': `${storageResourceId}`
                    }, 'copy-target-resource': {
                        'id': `${folderResourceId}`
                    }
                }
            }, 'asset-details': {
                'title': {
                    'value': `${assetTitle}`, 'isExpression': false
                }, 'asset-origin': {
                    'value': 'CAPTION', 'isExpression': false
                }
            }
        }
        return (await requestContext.put(`api/actions/${actionId}/configuration`, {headers, data})).status();
    }

    private static async updateLaunchConfig(requestContext: APIRequestContext, workflowDefinitionId: number, actionId: number) {
        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        const data = {
            'workflows': [{
                'Workflow': {
                    'id': workflowDefinitionId
                }
            }]
        };
        return (await requestContext.put(`api/actions/${actionId}/configuration`, {headers, data})).status();
    }

    private static async searchActionByName(requestContext: APIRequestContext, actionName: string) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        return await requestContext.get(`/api/actions;name=${actionName}`, {headers});
    }

    private static async runPurgeAction(requestContext: APIRequestContext, actionId: number, assetId: number) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        const data = {
            'actionId': actionId, 'assetId': assetId
        }
        return (await requestContext.post(`/api/jobs`, {headers, data})).status();
    }

    private static async updateModifyRelationshipConfigForCaption(requestContext: APIRequestContext, actionId: number, assetId: number) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        const data = {
            'parent': {
                'parent-asset-id': {
                    'value': `${assetId}`, 'isExpression': false
                }
            }, 'asset-origin': {
                'value': 'CAPTION', 'isExpression': false
            }, 'reference-name': {
                'value': `Subtitle For Automation`, 'isExpression': false
            }, 'update-parent-relationship': true

        }
        return (await requestContext.put(`api/actions/${actionId}/configuration`, {headers, data})).status();
    }
}
