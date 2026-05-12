import {Locator, Page} from 'playwright-core';
import {BasePageObject, FlexTestUtil} from 'flex-basepage';
import {EnvVariableManager} from '../../util/envVariableManager';

export class CreateTaxonomyModal extends BasePageObject {

    private readonly _createIcon: Locator;
    private readonly _taxonomyTable: Locator;
    private readonly _nameField: Locator;
    private readonly _createTaxonomyModal: Locator;
    private readonly _selectAccount: Locator;
    private readonly _createButton: Locator;
    private readonly _visibility: Locator;
    private readonly _displayInAppsCheckbox: Locator;

    constructor(page: Page) {

        super(page);

        // ToDo: Need to add data-e2e - https://dalet.atlassian.net/browse/FA-3220
        this._createIcon = this.page.getByTestId('create');
        this._taxonomyTable = this.page.locator('//div[contains(@class,"flex-grid taxonomy-listing")]')
        this._nameField = this.page.getByTestId('name');
        this._createTaxonomyModal = this.page.locator('//div[starts-with(@class,\'create-panel\') and contains(@class,\'taxonomy\')]');
        this._selectAccount = this.page.locator('//a[@role=\'menuitem\']');
        this._createButton = this.page.getByTestId('create-button');
        this._visibility = this._createTaxonomyModal.getByTestId('visibility');
        this._displayInAppsCheckbox = this.page.getByTestId('displayInApps');
    }

    async createTaxonomy(taxonomyName: string, displayInApps: boolean) {

        await FlexTestUtil.expect(this._taxonomyTable).toBeVisible();
        await this._createIcon.click();
        await FlexTestUtil.expect(this._createTaxonomyModal).toBeVisible();
        await this.enterText(this._nameField, taxonomyName);
        await this._visibility.click();
        await (this._selectAccount).filter({hasText: EnvVariableManager.getLoginCredentials().account}).click();
        if (displayInApps == true) {
            await this._displayInAppsCheckbox.check();
        }
        await this._createButton.click();
    }
}
