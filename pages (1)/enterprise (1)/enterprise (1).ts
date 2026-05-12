import {BasePageObject, FlexTestUtil} from 'flex-basepage';
import {AddToGroupAction} from './action/runConfiguration/group/addToGroupAction';
import {AddToCreateGroupAction} from './action/runConfiguration/group/addToCreateGroupAction';
import {CreateNewAction} from './action/createNewAction';
import {GroupObject} from './group/groupObject';
import {Page} from 'playwright-core';
import {GlobalSearch} from './globalSearch';
import {AssetView} from './asset/assetView';
import {JobDetail} from './asset/jobDetail';
import {LaunchAction} from './action/runConfiguration/launchAction';
import {AddToCreateMemberContainerAction} from './action/runConfiguration/addToImp/addToCreateMemberContainerAction';
import {AddToMemberContainerAction} from './action/runConfiguration/addToImp/addToMemberContainerAction';
import {EncodeSubtitleAction} from './action/runConfiguration/extract/encodeSubtitleAction';
import {CopyAction} from './action/runConfiguration/copy/copyAction';
import {CopyJefAction} from './action/runConfiguration/copy/copyJefAction';
import {Account} from './account/createNewAccount';
import {AssetImportAction} from './action/runConfiguration/import/assetImportAction';
import {AssetFolderImportAction} from './action/runConfiguration/import/assetFolderImportAction';
import {ImportCameraCardAction} from './action/runConfiguration/import/importCameraCardAction';
import {ImportEditAction} from './action/runConfiguration/import/importEditAction';
import {PurgeAction} from './action/runConfiguration/purge/purgeAction';
import {WizardAction} from './wizard/runConfiguration/wizardAction';
import {Desktop} from './tabs/desktop';
import {MoveAction} from './action/runConfiguration/move/moveAction';
import {JefMoveAction} from './action/runConfiguration/move/jefMoveAction';
import {NonAssetMoveAction} from './action/runConfiguration/move/nonAssetMoveAction';
import {MessageAction} from './action/runConfiguration/messageAction';
import {RenameAction} from './action/runConfiguration/renameAction';
import {NonAssetPurgeAction} from './action/runConfiguration/purge/nonAssetPurgeAction';
import {SetMetadataAction} from './action/runConfiguration/metadata/setMetadataAction';
import {CreateNewWizard} from './wizard/createNewWizard';
import {ExtractAudioWaveformAction} from './action/runConfiguration/extract/extractAudioWaveformAction';
import {ImportImageSequence} from './action/runConfiguration/import/importImageSequence';
import {UpdateMultipleMetadataAction} from './action/runConfiguration/metadata/updateMultipleMetadataAction';
import {Settings} from './tabs/settings';
import {CreateTarAction} from './action/runConfiguration/createObject/createTarAction';
import {UnTarAction} from './action/runConfiguration/createObject/unTarAction';
import {CreatePlaceholderAsset} from './action/runConfiguration/createObject/createPlaceholderAssetAction';
import {CreateUserDefinedObject} from './action/runConfiguration/createObject/createUserDefinedObjectAction';
import {ArchiveAction} from './action/runConfiguration/archive/archiveAction';
import {RioBrokerArchive} from './action/runConfiguration/archive/rioBrokerArchiveAction';
import {CloudArchiveAction} from './action/runConfiguration/archive/cloudArchiveAction';
import {DivaArchiveAction} from './action/runConfiguration/archive/divaArchiveAction';
import {Access} from './tabs/access';
import {Admin} from './tabs/admin';
import {Assets} from './tabs/assets';
import {Jobs} from './tabs/jobs';
import {Players} from './tabs/players';
import {Resources} from './tabs/resources';
import {Tasks} from './tabs/tasks';
import {Header} from './header/header';
import {WorkFlows} from './tabs/workFlows';
import {CreateCompositionProxy} from './action/runConfiguration/createProxy/createCompositionProxyAction';
import {CreateProxyFsp} from './action/runConfiguration/createProxy/createProxyFspAction';
import {RightPanel} from './rightPanel/rightPanel';
import {SegmentedProxy} from './action/runConfiguration/createProxy/segmentedProxyAction';
import {SetSchemaAction} from './action/runConfiguration/metadata/setSchemaAction';
import {AsperaConsoleDeliver} from './action/runConfiguration/deliver/asperaConsoleDeliverAction';
import {User} from './user/user';
import {Checksum} from './action/runConfiguration/checksum/checksumAction';
import {PermissionAction} from "./action/runConfiguration/permission/permissionAction";
import {DeleteAction} from "./action/runConfiguration/delete/deleteAction";

export class Enterprise extends BasePageObject {

    addToGroupAction: AddToGroupAction;
    addToCreateGroupAction: AddToCreateGroupAction;
    newAction: CreateNewAction;
    newWizard: CreateNewWizard;
    newGroup: GroupObject;
    assetView: AssetView;
    globalSearch: GlobalSearch;
    jobDetail: JobDetail;
    launchAction: LaunchAction;
    addToMemberContainerAction: AddToMemberContainerAction;
    addToCreateMemberContainerAction: AddToCreateMemberContainerAction;
    extactAudioWaveform: ExtractAudioWaveformAction;
    encodeSubtitle: EncodeSubtitleAction;
    copyAction: CopyAction;
    copyJefAction: CopyJefAction;
    account: Account;
    importEditAction: ImportEditAction;
    importCameraCardAction: ImportCameraCardAction;
    assetFolderImportAction: AssetFolderImportAction;
    assetImportAction: AssetImportAction;
    purgeAction: PurgeAction;
    wizardAction: WizardAction;
    desktop: Desktop;
    moveAction: MoveAction;
    jefMoveAction: JefMoveAction;
    nonAssetMoveAction: NonAssetMoveAction;
    messageAction: MessageAction;
    renameAction: RenameAction;
    nonAssetPurgeAction: NonAssetPurgeAction;
    setMetadataAction: SetMetadataAction;
    importImageSequence: ImportImageSequence;
    updateMultipleMetadataAction: UpdateMultipleMetadataAction;
    settings: Settings;
    createTarAction: CreateTarAction;
    unTarAction: UnTarAction;
    createPlaceholderAsset: CreatePlaceholderAsset;
    createUserDefinedObject: CreateUserDefinedObject;
    archiveAction: ArchiveAction;
    rioBrokerArchive: RioBrokerArchive;
    cloudArchiveAction: CloudArchiveAction;
    divaArchiveAction: DivaArchiveAction;
    access: Access;
    admin: Admin;
    assets: Assets;
    jobs: Jobs;
    players: Players;
    resources: Resources;
    tasks: Tasks;
    header: Header;
    workflows: WorkFlows;
    createCompositionProxy: CreateCompositionProxy;
    createProxyFsp: CreateProxyFsp;
    rightPanel: RightPanel;
    segmentedProxy: SegmentedProxy;
    setSchemaAction: SetSchemaAction
    asperaConsoleDeliver: AsperaConsoleDeliver;
    user: User;
    checksum: Checksum;
    permissionAction: PermissionAction;
    deleteAction: DeleteAction;


    constructor(page: Page) {

        super(page);
        this.addToGroupAction = new AddToGroupAction(page);
        this.addToCreateGroupAction = new AddToCreateGroupAction(page);
        this.newAction = new CreateNewAction(page);
        this.newGroup = new GroupObject(page);
        this.newWizard = new CreateNewWizard(page);
        this.assetView = new AssetView(page);
        this.globalSearch = new GlobalSearch(page);
        this.jobDetail = new JobDetail(page);
        this.launchAction = new LaunchAction(page);
        this.addToMemberContainerAction = new AddToMemberContainerAction(page);
        this.addToCreateMemberContainerAction = new AddToCreateMemberContainerAction(page);
        this.encodeSubtitle = new EncodeSubtitleAction(page);
        this.extactAudioWaveform = new ExtractAudioWaveformAction(page);
        this.copyAction = new CopyAction(page);
        this.copyJefAction = new CopyJefAction(page);
        this.account = new Account(page);
        this.importEditAction = new ImportEditAction(page);
        this.importCameraCardAction = new ImportCameraCardAction(page);
        this.assetImportAction = new AssetImportAction(page);
        this.assetFolderImportAction = new AssetFolderImportAction(page);
        this.purgeAction = new PurgeAction(page);
        this.wizardAction = new WizardAction(page);
        this.desktop = new Desktop(page);
        this.moveAction = new MoveAction(page);
        this.jefMoveAction = new JefMoveAction(page);
        this.nonAssetMoveAction = new NonAssetMoveAction(page);
        this.messageAction = new MessageAction(page);
        this.renameAction = new RenameAction(page)
        this.nonAssetPurgeAction = new NonAssetPurgeAction(page);
        this.setMetadataAction = new SetMetadataAction(page);
        this.importImageSequence = new ImportImageSequence(page);
        this.updateMultipleMetadataAction = new UpdateMultipleMetadataAction(page);
        this.settings = new Settings(page);
        this.createTarAction = new CreateTarAction(page);
        this.unTarAction = new UnTarAction(page);
        this.createPlaceholderAsset = new CreatePlaceholderAsset(page);
        this.createUserDefinedObject = new CreateUserDefinedObject(page);
        this.archiveAction = new ArchiveAction(page);
        this.rioBrokerArchive = new RioBrokerArchive(page);
        this.cloudArchiveAction = new CloudArchiveAction(page);
        this.divaArchiveAction = new DivaArchiveAction(page);
        this.access = new Access(page);
        this.admin = new Admin(page);
        this.assets = new Assets(page);
        this.jobs = new Jobs(page);
        this.players = new Players(page);
        this.resources = new Resources(page);
        this.tasks = new Tasks(page);
        this.header = new Header(page);
        this.workflows = new WorkFlows(page);
        this.createCompositionProxy = new CreateCompositionProxy(page);
        this.createProxyFsp = new CreateProxyFsp(page);
        this.rightPanel = new RightPanel(page);
        this.segmentedProxy = new SegmentedProxy(page);
        this.setSchemaAction = new SetSchemaAction(page)
        this.asperaConsoleDeliver = new AsperaConsoleDeliver(page);
        this.user = new User(page);
        this.checksum = new Checksum(page);
        this.permissionAction = new PermissionAction(page);
        this.deleteAction = new DeleteAction(page);
    }

    /**
     * Check job history assuming assertions for the history list passed from the spec file.
     * Assume you start from the asset view page to then navigate across job tab and history tab.
     * @param historyParam
     */
    async verifyJobHistory(historyParam: Array<{ jobIdentifier: string, job: string }>) {

        const historyEntryToFind = [...historyParam];
        const jobCount = await this.assetView.waitAndGetJobCountInJobTab();

        //Below loop matches history list sent from spec against each entry in job tab to validate the history.
        for (let index = 0; index < jobCount; index++) {
            const jobEntry = await this.assetView.resultName.nth(index);
            const jobDescription = await jobEntry.textContent();
            const historyFoundIndex = historyEntryToFind.findIndex(entry => jobDescription?.toLowerCase()?.includes(` ${entry.job}`));

            if (historyFoundIndex !== -1) {
                const historyFound = historyEntryToFind.splice(historyFoundIndex, 1)[0];
                await jobEntry.click();

                // Below method[locator and action] is from jobDetail PO.
                await this.jobDetail.clickHistoryTab();

                // Below method[locator and action] is from jobDetail PO.
                await this.jobDetail.verifyHistory(historyFound.jobIdentifier);

                // Navigate back to jobs tab from history.
                // Below method[locaor and action] is from jobDetail PO.
                await this.jobDetail.clickAssetViewButton();
                await this.assetView.jobsTab.click();
            }
        }
        await FlexTestUtil.expect(historyEntryToFind.length).toBe(0);
    }

    /**
     * The below code verified if an element located by its CSS selector is on the right|Left|Center  of the page.
     * @params myElement
     * @params side ~ right , left , center
     * **/

    async verifyElementPosition(page: Page, myElement: string, side: string): Promise<void> {

        const element = await page.locator(myElement);
        const boundingBox = await element.boundingBox();
        const pageWidth = await page.evaluate(() => window.innerWidth);

        switch (side) {
            case 'right':
                if (boundingBox && boundingBox.x + boundingBox.width > pageWidth / 2) {
                } else {
                    throw new Error(`The ${myElement} is not on the right side of the page.`);
                }
                break;
            case 'left':
                if (boundingBox && boundingBox.x < pageWidth / 2) {
                } else {
                    throw new Error(`The ${myElement} is not on the left side of the page.`);
                }
                break;
            case 'center':
                const pageHeight = await page.evaluate(() => window.innerHeight);
                const centerX = pageWidth / 2;
                const centerY = pageHeight / 2;

                if (boundingBox && boundingBox.x < centerX && boundingBox.x + boundingBox.width > centerX && boundingBox.y < centerY && boundingBox.y + boundingBox.height > centerY) {
                } else {
                    throw new Error(`The ${myElement} is not on the center side of the page.`);
                }
                break;
            default:
                throw new Error(`Invalid side: ${side}`);
        }
    }
}
