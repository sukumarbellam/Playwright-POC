const common_functions = require('../../utility/common_functions/common_functions.js').common_functions;

export default class lead {
    constructor(page, testInfo) {
        this.testInfo = testInfo;
        this.page = page;
        this.newLeadButton = page.locator("//button[@name='New']");
        // this.newopportunityStage = page.locator('//button[@aria-label = "Stage" ]');
        this.lastName = page.locator(`//input[@name = "lastName" ]`);
        this.companyName = page.locator(`//input[@name = "Company" ]`);
        this.saveButton = page.locator(`//button[@name = "SaveEdit" ]`);
    }
    async clickNewbutton(page, testInfo, stepDescription) {
        if (await common_functions.verify_element_is_displayed(this.newLeadButton)) {
            await common_functions.clickOnElement(this.newLeadButton);
            await common_functions.generateReport(page, testInfo, true, stepDescription);
            return;
        }
        await common_functions.generateReport(page, testInfo, false, 'Desired button is not clicked');
        return;
    }
    async EnterLastName(page, testInfo, lastName, stepDescription) {
        if (await common_functions.verify_element_is_displayed(this.lastName)) {
            await common_functions.EnterDatainInputField(this.lastName, lastName);           
            await common_functions.generateReport(page, testInfo, true, stepDescription);
            return;
        }
        await common_functions.generateReport(page, testInfo, false, 'last name is not visible');
        return;
    }
    async EnterCompanyName(page, testInfo, companyName, stepDescription) {
        if (await common_functions.verify_element_is_displayed(this.companyName)) {
            await common_functions.EnterDatainInputField(this.companyName, companyName);           
            await common_functions.generateReport(page, testInfo, true, stepDescription);
            return;
        }
        await common_functions.generateReport(page, testInfo, false, 'compay name is not visible');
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
     async leadNameisVisible(page, testInfo, name,stepDescription){
         if (await common_functions.verify_element_is_displayed(page.locator(`//slot[@name="primaryField"]//lightning-formatted-name[contains(text(),"${name}")]`))) {
            await common_functions.generateReport(page, testInfo, true, stepDescription);
            return;
        }
        await common_functions.generateReport(page, testInfo, false, 'Desired button is not clicked');
        return;
    }



}

