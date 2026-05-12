import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexTestUtil} from 'flex-basepage';

/*PLUGIN: Purge PLUGIN_TYPE: Purge*/
export class PurgeAction extends ActionBase {

    private readonly _traverseChildrenRadioBtn: Locator;
    private readonly _traverseChildrenValue: Locator;

    async getTraverseChildren(){

        return await this._traverseChildrenValue.textContent() == 'Yes';
     }
     
    constructor(page: Page) {

        // TODO: selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3192
        super(page);
        this._traverseChildrenRadioBtn = this.page.getByTestId("____mio_field____Default purge:traverse-children");
        this._traverseChildrenValue = this.page.locator("//td[contains(@class,'traverse-children variable_value')]");
    }

    async editTraverseChildrenConfig(traverseChildren: boolean) {

        await FlexTestUtil.expect(await this._traverseChildrenRadioBtn.first()).toBeVisible();

        // ToDo: Need to look for value attribute for the radio button in below scenario. Need to update the locator.
        if(traverseChildren == true){
            await this._traverseChildrenRadioBtn.locator('//input[@value="true"]').check();
        }
        if(traverseChildren == false){
            await this._traverseChildrenRadioBtn.locator('//input[@value="false"]').check();
        }
        await this.saveButton.click();
        await this.expandAll.click();
    }
}
