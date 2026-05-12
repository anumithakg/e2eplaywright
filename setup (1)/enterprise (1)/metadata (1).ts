import {APIRequestContext} from 'playwright-core';
import {constants} from './data/constants';
import {EnterpriseUtilSetup} from './enterpriseUtil';

export class MetadataProxy {

    static async createMetadataDefinitionWithObjectAndEnable(request: APIRequestContext, metadataDefinitionName: string) {

        let metadataDefinitionResponse = await this.newMetadataDefinition(request, metadataDefinitionName);
        if (Number(await metadataDefinitionResponse.status()) === 201) {
            const metadataDefinitionId = Number(JSON.parse(await metadataDefinitionResponse.text()).id);
            await this.attachObjectToMetadata(request, metadataDefinitionId);
            await this.enableMetadataDefinition(request, metadataDefinitionId);
            return metadataDefinitionId;
        } else {
            return null;
        }
    }

    static async createNewVariantForMediaAsset(requestContext: APIRequestContext, metadataDefinitionId: number, variantName?:string) {

        let variant = variantName?variantName : constants.mediaAsset.type;
        let createNewVariantResponse = await this.createVariant(requestContext, metadataDefinitionId, variant, constants.objectTypeId.mediaAsset);
        if (Number(await createNewVariantResponse.status()) === 201) {
            const variantId = Number(JSON.parse(await createNewVariantResponse.text()).id);
            return variantId;
        } else {
            return null;
        }
    }

    static async createNewVariantForImageAsset(requestContext: APIRequestContext, metadataDefinitionId: number, variantName?:string) {

        let variant = variantName?variantName : constants.imageAsset.type;
        let createNewVariantResponse = await this.createVariant(requestContext, metadataDefinitionId, variant, constants.objectTypeId.imageAsset);
        if (Number(await createNewVariantResponse.status()) === 201) {
            const variantId = Number(JSON.parse(await createNewVariantResponse.text()).id);
            return variantId;
        } else {
            return null;
        }
    }

    private static async newMetadataDefinition(requestContext: APIRequestContext, metadataDefinitionName: string) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        const visibilityId = await EnterpriseUtilSetup.getVisibilityId();
        const data = {
            'accountId': visibilityId,
            'description': metadataDefinitionName,
            'name': metadataDefinitionName,
            'systemMetadata': false,
            'visibilityIds': [
                visibilityId
            ]
        };
        return await requestContext.post('/api/metadataDefinitions', {headers, data});
    }

    private static async createVariant(requestContext: APIRequestContext, metadataDefinitionId: number, variant: string, objectType: number) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        const visibilityId = await EnterpriseUtilSetup.getVisibilityId();
        const data = {
            'defaultMetadataDefinition': metadataDefinitionId,
            'defaultVariant': true,
            'metadataDefinitionIds': [
                metadataDefinitionId
            ],
            'name': variant,
            'objectTypeId': objectType,
            'staticMetadatas': [
                {
                    'defaultMetadataDefinition': true,
                    'index': 1,
                    'metadataDefinitionEntityId': metadataDefinitionId,
                    'metadataDefinitionId': metadataDefinitionId
                }
            ],
            'visibilityIds': [
                visibilityId
            ]
        };
        return await requestContext.post('/api/variants', {headers, data});
    }

    private static async attachObjectToMetadata(requestContext: APIRequestContext, metadataDefinitionId: number) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        const data = {
            'definitionId': metadataDefinitionId,
            'name': 'root',
            'definition': [
                {
                    'id': metadataDefinitionId,
                    'name': 'string-variable',
                    'displayName': 'string-variable',
                    'type': 'string',
                    'searchable': false,
                    'editable': true,
                    'required': false,
                    'formType': 'text',
                    'maxLength': -1,
                    'isVisible': true
                }
            ]
        };
        await requestContext.put(`/api/metadataDefinitions/${metadataDefinitionId}/definition`, {headers, data});
    }

    static async deleteVariant(requestContext: APIRequestContext, variantId: number) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        return (await requestContext.delete(`api/variants/${variantId}`, {headers})).status();
    }

    private static async enableMetadataDefinition(requestContext: APIRequestContext, metadataDefinitionId: number) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        const data = {
            'action': constants.actions.enable
        }
        return (await requestContext.post(`api/metadataDefinitions/${metadataDefinitionId}/actions`, {headers, data})).status();
    }

    static async destroyMetadataDefinition(requestContext: APIRequestContext, metadataDefinitionId: number) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        const data = {
            'action': constants.actions.delete
        }
        return (await requestContext.post(`api/metadataDefinitions/${metadataDefinitionId}/actions`, {headers, data})).status();
    }

    static async getmetadataDefinitionIdByUUID(request: APIRequestContext, metadataDefinitionUUID: string) {

        let metadataId = await MetadataProxy.searchMetadataDefinitionByUUID(request, metadataDefinitionUUID);
        return metadataId[0].id;
    }

    private static async searchMetadataDefinitionByUUID(requestContext: APIRequestContext, metadataDefinitionUUID: string) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        let metadataResponse =  await requestContext.get(`/api/metadataDefinitions;uuid=${metadataDefinitionUUID}`, { headers });
        return JSON.parse(await metadataResponse.text()).metadataDefinitions;
    }
}
