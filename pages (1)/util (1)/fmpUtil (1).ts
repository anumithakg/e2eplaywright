import {Page} from 'playwright-core';
import {constants} from '../../setup/enterprise/data/constants';
import {FlexLocator} from 'flex-basepage';

export class FmpUtil {

    static async waitForElementDisplay(reloadElementToClick: FlexLocator, reloadElementResult: FlexLocator, reloadElementToVerify: FlexLocator, page: Page) {
        for (let counter = 0; counter < constants.timeInterval; counter++) {
            if (await reloadElementToVerify.isVisible() && await reloadElementToClick.isVisible() && await reloadElementResult.isVisible()) {
                return true;
            } else {
                await reloadElementToClick.click();
                await page.waitForTimeout(constants.waitTimeout);
                console.log('Reloading.. !!')
            }
        }
        throw new Error('Expected Element not found upon waiting');
    }

    static async refreshCollectionList(expectedLength: number, refreshElement: FlexLocator, itemsTotal: FlexLocator, page: Page) {
        for (let counter = 0; counter < constants.timeInterval; counter++) {
            if ((await itemsTotal.innerText()).includes(expectedLength.toString())) {
                return true;
            } else {
                await refreshElement.click();
                /* Assests added to collection list takes time to reflect in collection Listing.
                Added below wait to refresh the collection list until the expected length is retrieved. */
                await page.waitForTimeout(constants.collectionWaitTimeout);
                console.log('Reloading Collection list.. !!')
            }
        }
        throw new Error('Items total do not match with the Collection list');
    }
}
