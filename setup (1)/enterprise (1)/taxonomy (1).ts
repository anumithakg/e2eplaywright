import {APIRequestContext} from 'playwright-core';
import {EnterpriseUtilSetup} from './enterpriseUtil';

export class Taxonomy {

    static async deleteTaxonomyusingName(requestContext: APIRequestContext, taxonomyName: string) {

        const taxonId = await this.getTaxonomyId(requestContext, taxonomyName);
        return await this.deleteTaxonomy(requestContext, taxonId);
    }

    private static async getTaxonomyId(requestContext: APIRequestContext, taxonomyName: string) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        return (JSON.parse(await (await requestContext.get(`/api/taxonomies/${taxonomyName}`, {headers})).text()).id);
    }

    private static async deleteTaxonomy(requestContext: APIRequestContext, taxonId: number) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        return (await (await requestContext.delete(`/api/taxonomies/${taxonId}`, {headers})).status());
    }
}
