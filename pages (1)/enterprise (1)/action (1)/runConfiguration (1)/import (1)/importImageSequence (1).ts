import {Locator, Page} from 'playwright-core';
import {ActionBase} from '../../../actionBase';
import {FlexLocator} from 'flex-basepage';

/** PLUGIN:Import Image Sequence, PLUGIN_TYPE: Import **/
export class ImportImageSequence extends ActionBase {

    private readonly _imageSequenceStorageResource: Locator;
    private readonly _imageSequenceFolder: Locator;
    private readonly _imageSequenceFirstFile: Locator;
    private readonly _imageSequenceFrameCount: Locator;
    private readonly _imageSequenceTitle: Locator;
    private readonly _imageSequenceDescription: Locator;
    private readonly _expandSourceFile: Locator;
    private readonly _firstFileValue: Locator;
    private readonly _frameCountValue: Locator;
    private readonly _titleValue: Locator;
    private readonly _descriptionValue: Locator;
    private readonly _imageSequenceFolderValue: Locator;
    private readonly _storageResourceValue: Locator;

    get expandSourceFile(): FlexLocator {
        return this._expandSourceFile;
    }

    get storageResourceValue() {
        return this._storageResourceValue;
    }

    get imageSequenceFolderValue() {
        return this._imageSequenceFolderValue;
    }

    get firstFileValue() {
        return this._firstFileValue;
    }

    get frameCountValue() {
        return this._frameCountValue;
    }

    get titleValue() {
        return this._titleValue;
    }

    get descriptionValue() {
        return this._descriptionValue;
    }


    constructor(page: Page) {

        // Created a ticket to remove index from data e2e https://dalet.atlassian.net/browse/FA-3216
        super(page);
        this._imageSequenceStorageResource = this.page.locator('//select[@name="____mio_field____image-sequence-import-action-configuration:source-file[0]:source[0]:source-storage-resource[0]"]');
        this._imageSequenceFolder = this.page.locator('//input[@name="____mio_field____image-sequence-import-action-configuration:source-file[0]:source[0]:source-folder-name[1]"]');
        this._imageSequenceFirstFile = this.page.locator('//input[@data-e2e="image-sequence-import-action-configuration:source-file:source:first-file"]');
        this._imageSequenceFrameCount = this.page.locator('//input[@data-e2e="image-sequence-import-action-configuration:source-file:source:frame-count"]')
        this._imageSequenceTitle = this.page.locator('//input[@data-e2e="image-sequence-import-action-configuration:source-file:asset-details:title"]');
        this._imageSequenceDescription = this.page.locator('//input[@data-e2e="image-sequence-import-action-configuration:source-file:asset-details:description"]');
        this._imageSequenceFolderValue = this.page.locator('//td[@class="source-folder-name variable_value cell-width-33"]');
        this._firstFileValue = this.page.locator('//td[@class="first-file variable_value cell-width-33"]');
        this._frameCountValue = this.page.locator('//td[@class="frame-count variable_value cell-width-33"]');
        this._titleValue = this.page.locator('//td[@class="title variable_value cell-width-33"]');
        this._descriptionValue = this.page.locator('//td[@class="description variable_value cell-width-33"]');
        this._storageResourceValue = this.page.locator('//td[@class="source-storage-resource variable_value cell-width-33"]');
        this._expandSourceFile = this.page.locator('//tr[@title="Click to expand"]');
    }


    async editImageSequenceConfiguration(imageSequenceStorageResource: string, imageSequenceFolder: string, firstFile: string, frameCount: string, assetTitle: string, assetDescription: string) {

        await this._imageSequenceStorageResource.selectOption(imageSequenceStorageResource);
        await this._imageSequenceFolder.fill(imageSequenceFolder);
        await this._imageSequenceFirstFile.fill(firstFile);
        await this._imageSequenceFrameCount.fill(frameCount);
        await this._imageSequenceTitle.fill(assetTitle);
        await this._imageSequenceDescription.fill(assetDescription);
        await this.saveButton.click();
        await this.expandSourceFile.click();
    }
}
