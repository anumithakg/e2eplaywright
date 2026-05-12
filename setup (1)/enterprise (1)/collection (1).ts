import {APIRequestContext} from 'playwright-core';
import {EnterpriseUtilSetup} from './enterpriseUtil';
import {FlexTestUtil} from 'flex-basepage';

export class CollectionProxy {

    static async deleteCollection(requestContext: APIRequestContext, collectionUUID: number) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        return (await requestContext.delete(`api/collections/${collectionUUID}`, {headers})).status();
    }

    static async deleteCollectionList(requestContext: APIRequestContext) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        let collectionUUID = (JSON.parse(await (await requestContext.get(`api/collections/`, {headers})).text()).collections);
        if (collectionUUID.length > 0) {
            for (let counter = 0; counter < collectionUUID.length; counter++) {
                await FlexTestUtil.expect(await this.deleteCollection(requestContext, collectionUUID[counter].uuid)).toEqual(204);
            }
        }
    }

    static async createCollection(requestContext: APIRequestContext, collectionName: string) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        const data = {
            'name': collectionName
        };
        return (JSON.parse(await (await requestContext.post('/api/collections', {headers, data})).text()).uuid);
    }

    static async addMediaAssetListToCollection(requestContext: APIRequestContext, assetIdArray: Array<string>, collectionUUID: string, assetSize: number) {

        let itemArray: Array<object> = [];
        for (let counter = 0; counter < assetSize; counter++) {
            itemArray.push({
                'id': assetIdArray[counter], 'type': 'media-asset'
            });
        }
        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        const data = {
            'items': itemArray
        };
        await FlexTestUtil.expect((await requestContext.put(`/api/collections/${collectionUUID}/items`, {
            headers, data
        })).status()).toEqual(200);
        return true;
    }
}
