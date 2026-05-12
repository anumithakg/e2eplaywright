import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: Archive PLUGIN_TYPE: Archive*/
export class ArchiveAction extends ActionBase {

    private readonly _folderResourceInput: Locator;
    private readonly _folderResourceInputValue: Locator;
 
    get folderResourceInputValue(): FlexLocator {
        return this._folderResourceInputValue;
    }
    
    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3217
        super(page);
        this._folderResourceInput = this.page.locator("//select[@data-e2e='vfs-archive:folder-resource[0]']");
        this._folderResourceInputValue = this.page.locator("//td[contains(@class,'folder-resource variable_value')]//a");
    }

    async editArchiveConfig(folderResource: string) {

        // add folder resource
        await this._folderResourceInput.selectOption(folderResource);
        await this.saveButton.click();
        await this.expandAll.click();
    }
}
