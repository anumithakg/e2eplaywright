// Centralise the access to env variable, when adding new variable make sure to group together with logical meaning.
// Never access process.env variable outside this manager.

import {constants} from '../../setup/enterprise/data/constants';

export class EnvVariableManager {

    /* By default, accountName set in the playwright.config.ts
    We can override the accountName and pass it from spec file.*/
    static getLoginCredentials(accountName?: string) {
        switch (accountName) {

            case constants.accounts.master:

                return {
                    username: process.env.MASTER_LOGIN_USER,
                    password: process.env.MASTER_LOGIN_PASSWORD,
                    account: process.env.MASTER_ACCOUNT_NAME,
                    accountId: process.env.MASTER_ACCOUNT_ID
                };

            case constants.accounts.secondaryUser:

                return {
                    username: process.env.SECONDARY_LOGIN_USER,
                    password: process.env.SECONDARY_LOGIN_PASSWORD,
                };

            default:

                return {
                    username: process.env.LOGIN_USER,
                    password: process.env.LOGIN_PASSWORD,
                    account: process.env.ACCOUNT_NAME,
                    accountId: process.env.ACCOUNT_ID
                };
        }
    }

    static getEnv() {

        return process.env.ENV ?? 'qa1';
    }

    static getTestAccountURL(accountName?: string) {

        const env = EnvVariableManager.getEnv();
        const account = accountName ? accountName : EnvVariableManager.getLoginCredentials().account;
        return `https://${account}.${env}.ooflex.net`;
    }
}
