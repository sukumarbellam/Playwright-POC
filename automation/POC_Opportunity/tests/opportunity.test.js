const { test, expect } = require("@playwright/test");
const { default: opportunity } = require("../pageObjects/opportunity.js");
var common_functions = require('../../utility/common_functions/common_functions.js').common_functions;
import opportunitypage from "../pageObjects/opportunity.js";
import { json_utility } from "../../utility/json_utility/json_utility.js";
const testDataInput = JSON.parse(JSON.stringify(require(`../resources/opportunity.json`)));

test.describe('Verify that opportunity sample', () => {
    var tc_field_Values;
    test.beforeEach(async ({ page }, testInfo) => {
        tc_field_Values = await json_utility.readJson(testDataInput, testInfo.title);
        
    });
    test('Verify that opportunity creation is working', { tag: '@demo' }, async ({ page }, testInfo) => {
        test.setTimeout(360000);
        await common_functions.impersonateUser(page, tc_field_Values.username, tc_field_Values.password);        
        await common_functions.selectModuleApplauncher(page, tc_field_Values.appName);
        await common_functions.closeAllOpenTabs(page, testInfo, "to close all the existing tabs");
        await page.waitForTimeout(3000);
        let newOpportunityPage_found = new opportunitypage(page);
        await newOpportunityPage_found.clickNewbutton(page, testInfo, "Click on the New Button");
        await newOpportunityPage_found.EnterDateInCloseDate(page, testInfo, tc_field_Values.close_date, 'Entering the close date');
        await newOpportunityPage_found.selectStagePicklist(page, testInfo, tc_field_Values.Opportunity_Type, 'Select the opportunity type');        
        await newOpportunityPage_found.EnterOpportunityName(page, testInfo,tc_field_Values.oppotunityName, "Entering the opportunity name");
        await newOpportunityPage_found.ClickOnSaveButton(page, testInfo, "Save", "Click On Save Button");
        await newOpportunityPage_found.OpportunityisVisible(page, testInfo, tc_field_Values.oppotunityName, "Opportunity is created and visible");
    });
})