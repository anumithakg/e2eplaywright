import {Locator, Page} from 'playwright-core';
import {FlexLocator, FlexTestUtil} from 'flex-basepage';
import {ActionBase} from '../../actionBase';

export class LaunchAction extends ActionBase {

    private readonly _launchActionButton: Locator;
    private readonly _launchActionNameDropdown: Locator;
    private readonly _runButton: Locator;
    private readonly _doneButton: Locator;
    private readonly _workflowCheckbox: Locator;

    get runButton(): FlexLocator {
        return this._runButton;
    }

    get launchAction(): FlexLocator {
        return this._launchActionButton;
    }

    get doneButton(): FlexLocator {
        return this._doneButton;
    }

    get workflowCheckbox(): FlexLocator {
        return this._workflowCheckbox;
    }

    constructor(page: Page) {

        super(page);
        this._launchActionButton = this.page.getByTestId("launch-image");
        this._launchActionNameDropdown = this.page.getByTestId("action_config");
        this._runButton = this.page.getByTestId("run_control");
        this._doneButton = this.page.getByTestId("done_control");
        this._workflowCheckbox = this.page.getByTestId("file_id");
    }

    async launchWorkflow(launchActionName: string) {

        await this._launchActionButton.click();
        await this._launchActionNameDropdown.click();
        await this._launchActionNameDropdown.selectOption({ label: `${launchActionName}` });
        await FlexTestUtil.expect(await this._workflowCheckbox).toBeChecked();
        await this._runButton.click();
        await this._doneButton.click();
    }
}
