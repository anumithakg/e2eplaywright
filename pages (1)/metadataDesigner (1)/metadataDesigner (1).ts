import {LeftPanel} from './leftPanel';
import {BasePageObject} from 'flex-basepage';
import {Page} from 'playwright-core';
import {Modal} from '../metadataDesigner/modal/modal';

export class MetadataDesigner extends BasePageObject {

    leftPanel: LeftPanel;
    modal: Modal

    constructor(page: Page) {

        super(page);
        this.leftPanel = new LeftPanel(page);
        this.modal = new Modal(page);
    }
}
