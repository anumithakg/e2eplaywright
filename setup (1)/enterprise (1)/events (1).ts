import {APIRequestContext} from 'playwright-core';
import {EnterpriseUtilSetup} from './enterpriseUtil';

export class Events {

    static async getEvents(requestContext: APIRequestContext) {
        const headers = await EnterpriseUtilSetup.getEnterpriseHeader();
        return (JSON.parse(await (await requestContext.get(`/api/events`, { headers })).text()).events);
    }
}
