import {APIRequestContext, Page} from 'playwright-core';
import {EnterpriseUtil} from '../../pages/util/enterpriseUtil';
import {constants} from './data/constants';
import {WorkflowProxy} from './workflow';
import {EnterpriseUtilSetup} from './enterpriseUtil';
import {FlexTestUtil} from 'flex-basepage';

export class AssetProxy {

    static async getMediaAsset(page: Page, request: APIRequestContext, playableAssetName: string) {

        let assetResponse = await AssetProxy.getAssetByName(request, playableAssetName);
        if (assetResponse.length > 0) {

            return await assetResponse[0].id;
        } else {

            return await this.createNewPlayableAsset(page, request, playableAssetName);
        }
    }

    static async getSubtitleAsset(page: Page, request: APIRequestContext, subtitleAssetName: string) {

        let assetResponse = await AssetProxy.getAssetByName(request, subtitleAssetName);
        if (assetResponse.length > 0) {

            return await assetResponse[0].id;
        } else {

            return await this.createNewSubtitleAsset(page, request, subtitleAssetName);
        }
    }

    static async createMediaPlaceholder(requestContext: APIRequestContext, placeholderName: string): Promise<number> {

        const createActionResponse = await AssetProxy.createPlaceholder(requestContext, placeholderName, constants.mediaAsset.type);
        return JSON.parse(await createActionResponse.text()).id;
    }

    static async createSubtitlePlaceholder(requestContext: APIRequestContext, placeholderName: string): Promise<number> {

        const createActionResponse = await AssetProxy.createPlaceholder(requestContext, placeholderName, constants.subtitleAsset.type);
        return JSON.parse(await createActionResponse.text()).id;
    }

    static async createBulkMediaPlaceholders(requestContext: APIRequestContext, placeholderName: string, noOfAssets: number): Promise<Array<number>> {

        const bulkAssetArray = await AssetProxy.createBulkPlaceholders(requestContext, placeholderName, noOfAssets);
        return bulkAssetArray;
    }

    static async deleteBulkMediaPlaceholders(requestContext: APIRequestContext, assetArray: Array<number>) {

        await AssetProxy.deleteBulkPlaceholders(requestContext, assetArray);
    }

    static async getAssetByName(requestContext: APIRequestContext, assetname: string): Promise<any> {

        const getAssetResponse = await AssetProxy.searchAssetByName(requestContext, assetname);
        return JSON.parse(await getAssetResponse.text()).assets;
    }

    static async destroyPlaceholder(requestContext: APIRequestContext, placeholderId: number) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        const data = {
            'action': constants.actions.delete
        }
        return (await requestContext.post(`api/assets/${placeholderId}/actions`, {headers, data})).status();
    }

    private static async createNewPlayableAsset(page: Page, request: APIRequestContext, playableAssetName: string) {

        let placeholderId = await AssetProxy.createMediaPlaceholder(request, playableAssetName);
        await WorkflowProxy.launchWorkflowApi(request, placeholderId, constants.playableAssetWorkflowId);
        await EnterpriseUtil.waitForWorkflowCompletion(page, request, placeholderId);
        return placeholderId;
    }

    private static async createNewSubtitleAsset(page: Page, request: APIRequestContext, subtitleAssetName: string) {

        let placeholderId = await AssetProxy.createSubtitlePlaceholder(request, subtitleAssetName);
        await WorkflowProxy.launchWorkflowApi(request, placeholderId, constants.subtitleAssetWorkflowId);
        await EnterpriseUtil.waitForWorkflowCompletion(page, request, placeholderId);
        return placeholderId;
    }

    private static async createPlaceholder(requestContext: APIRequestContext, placeholderName: string, placeholderType: string) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        const data = {
            'name': placeholderName, 'description': placeholderName, 'type': placeholderType
        };
        return await requestContext.post('/api/assets', {headers, data});
    }

    private static async createBulkPlaceholders(requestContext: APIRequestContext, placeholderName: string, noOfAssets: number) {

        let assetArray = [];
        for (let assetCounter = 0; assetCounter < noOfAssets; assetCounter++) {
            const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
            const data = {
                'name': placeholderName + new Date().getTime(), 'description': placeholderName, 'type': constants.mediaAsset.type
            };
            assetArray.push(JSON.parse(await (await requestContext.post('/api/assets', {headers, data})).text()).id);
        }
        return assetArray;
    }

    private static async deleteBulkPlaceholders(requestContext: APIRequestContext, assetArray: Array<number>) {

        for (let assetCounter = 0; assetCounter < assetArray.length; assetCounter++) {
            const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
            const data = {
                'action': constants.actions.delete
            }
            await FlexTestUtil.expect((await requestContext.post(`api/assets/${assetArray[assetCounter]}/actions`, {
                headers, data
            })).status()).toEqual(200);
        }
    }

    private static async searchAssetByName(requestContext: APIRequestContext, assetName: string) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        return await requestContext.get(`/api/assets;name=${assetName}`, {headers});
    }
}
