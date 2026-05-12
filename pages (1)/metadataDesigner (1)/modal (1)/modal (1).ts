import {BasePageObject} from 'flex-basepage';
import {Page} from 'playwright-core';
import {CreateTaxonomyModal} from './createTaxonomyModal';

export class Modal extends BasePageObject {

    createTaxonomyModal: CreateTaxonomyModal;

    constructor(page: Page) {

        super(page);
        this.createTaxonomyModal = new CreateTaxonomyModal(page);
    }
}
