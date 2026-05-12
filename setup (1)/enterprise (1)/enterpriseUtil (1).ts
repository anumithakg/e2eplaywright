import {EnvVariableManager} from '../../pages/util/envVariableManager';

export class EnterpriseUtilSetup {
    static getEnterpriseHeader(accountName?: string) {

        return {...EnterpriseUtilSetup.getAuthorizationHeader(accountName), ...EnterpriseUtilSetup.getContentTypeHeader()};
    }

    static getVisibilityId() {

        let credentials = EnvVariableManager.getLoginCredentials();
        return credentials.accountId;
    }

    static getContentTypeHeader() {

        return {'Content-Type': 'application/vnd.nativ.mio.v1+json'}
    }

    static getAuthorizationHeader(accountName?: string) {

        let credentials = EnvVariableManager.getLoginCredentials(accountName);
        return {'Authorization': `Basic ${btoa(`${credentials.username}:${credentials.password}`)}`}
    }
}
