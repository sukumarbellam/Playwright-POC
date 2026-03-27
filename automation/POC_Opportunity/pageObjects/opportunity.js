const common_functions = require('../../utility/common_functions/common_functions.js').common_functions;

export default class opportunity {
    constructor(page, testInfo) {
        this.testInfo = testInfo;
        this.page = page;
        this.newOpportunityButton = page.locator("//a[@title='New' and @role='button']");
        this.newopportunityStage = page.locator('//button[@aria-label = "Stage" ]');
        this.closeDate = page.locator(`//input[@name = "CloseDate" ]`);
        this.opportunityName = page.locator(`//input[@name = "Name" ]`);
        this.saveButton = page.locator(`//button[@name = "SaveEdit" ]`);
    }
    async clickNewbutton(page, testInfo, stepDescription) {
        if (await common_functions.verify_element_is_displayed(this.newOpportunityButton)) {
            await common_functions.clickOnElement(this.newOpportunityButton);
            await common_functions.generateReport(page, testInfo, true, stepDescription);
            return;
        }
        await common_functions.generateReport(page, testInfo, false, 'Desired button is not clicked');
        return;
    }
    async selectStagePicklist(page, testInfo, stagename, stepDescription) {
        if (await common_functions.verify_element_is_displayed(this.newopportunityStage)) {
            await common_functions.clickOnElement(this.newopportunityStage);
            await common_functions.clickOnElement(page.locator(`//lightning-base-combobox-item//span[text()="${stagename}"]`))
            await common_functions.generateReport(page, testInfo, true, stepDescription);
            return;
        }
        await common_functions.generateReport(page, testInfo, false, 'Desired button is not clicked');
        return;
    }
    async EnterDateInCloseDate(page, testInfo, closeDate, stepDescription) {
        if (await common_functions.verify_element_is_displayed(this.closeDate)) {
            await common_functions.EnterDatainInputField(this.closeDate, closeDate);
            await common_functions.generateReport(page, testInfo, true, stepDescription);
            return;
        }
        await common_functions.generateReport(page, testInfo, false, 'Desired button is not clicked');
        return;
    }
    async EnterOpportunityName(page, testInfo, name, stepDescription) {
        if (await common_functions.verify_element_is_displayed(this.opportunityName)) {
            await common_functions.EnterDatainInputField(this.opportunityName, name);
            await common_functions.generateReport(page, testInfo, true, stepDescription);
            return;
        }
        await common_functions.generateReport(page, testInfo, false, 'Desired button is not clicked');
        return;
    }
    async ClickOnSaveButton(page, testInfo, stepDescription) {
        if (await common_functions.verify_element_is_displayed(this.saveButton)) {
            await common_functions.clickOnElement(this.saveButton);
            await common_functions.generateReport(page, testInfo, true, stepDescription);
            return;
        }
        await common_functions.generateReport(page, testInfo, false, 'Desired button is not clicked');
        return;
    }
    async OpportunityisVisible(page, testInfo, name,stepDescription){
         if (await common_functions.verify_element_is_displayed(page.locator(`//slot[@name="primaryField"]//lightning-formatted-text[contains(text(),"${name}")]`))) {
            await common_functions.generateReport(page, testInfo, true, stepDescription);
            return;
        }
        await common_functions.generateReport(page, testInfo, false, 'Desired button is not clicked');
        return;
    }



}

