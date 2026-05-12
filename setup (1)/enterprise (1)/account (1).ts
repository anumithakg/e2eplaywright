import {APIRequestContext} from 'playwright-core';
import {EnterpriseUtilSetup} from './enterpriseUtil';
import {FlexTestUtil} from 'flex-basepage';
import {EnvVariableManager} from '../../pages/util/envVariableManager';
import {constants} from './data/constants';

export class AccountProxy {

    static async deleteAccount(requestContext: APIRequestContext, accountId: number, accountName?: string) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader(accountName);
        const url = EnvVariableManager.getTestAccountURL(accountName);
        const data = {
            'action': constants.account.delete
        }
        return (await requestContext.post(`${url}/api/accounts/${accountId}/actions`, {headers, data})).status();
    }

    static async clearAccountData(request: APIRequestContext, newAccountName: string, accountName?: string) {

        let accountResponse = JSON.parse(await (await this.searchAccountByName(request, newAccountName, accountName)).text()).accounts;
        if (accountResponse.length == 1) {
            await FlexTestUtil.expect(await this.deleteAccount(request, accountResponse[0].id, accountName)).toEqual(200);
            console.log(`${newAccountName} data cleared !!`);
        } else {
            console.log(`${newAccountName} not available !!`);
        }
    }

    private static async searchAccountByName(requestContext: APIRequestContext, newAccountName: string, accountName?: string) {

        const headers = await EnterpriseUtilSetup.getEnterpriseHeader(accountName);
        const url = EnvVariableManager.getTestAccountURL(accountName);
        return (await requestContext.get(`${url}/api/accounts;name=${newAccountName}`, {headers}));
    }
}
