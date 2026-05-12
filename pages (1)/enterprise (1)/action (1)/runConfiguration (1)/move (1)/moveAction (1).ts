import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase'
import {FlexLocator} from 'flex-basepage';

/*PLUGIN: Move PLUGIN_TYPE: Move*/
export class MoveAction extends ActionBase {

    private readonly _renameCheckboxTrue: Locator;
    private readonly _folderResourceValue: Locator;
    private readonly _folderResourceDropdown: Locator;
    private readonly _renameCheckboxValue: Locator;

    get folderResourceValue(): FlexLocator{

        return this._folderResourceValue;
    }

    async getRenameCheckboxValue(){

        return await this._renameCheckboxValue.textContent() == 'Yes';
     }
 
    constructor(page: Page) {

        // TODO selector need to use data-e2e[dynamic selector for certain locators] - https://dalet.atlassian.net/browse/FA-3192
        super(page);
        this._folderResourceDropdown = this.page.getByTestId('vfs-move:folder-resource[0]');
        this._folderResourceValue = this.page.locator('//td[contains(@class,"folder-resource variable_value")]');
        this._renameCheckboxTrue = this.page.locator("input[value='true']");
        this._renameCheckboxValue = this.page.locator("//span[@class='value']");
    }
     
    async editMoveConfig(folderResource: string) {

        await this._folderResourceDropdown.selectOption(folderResource);
        await this._renameCheckboxTrue.check();
        await this.saveButton.click();
        await this.expandAll.click();
    }
}
