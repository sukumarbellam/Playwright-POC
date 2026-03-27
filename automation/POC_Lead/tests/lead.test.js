const { test, expect } = require("@playwright/test");
const { default: opportunity } = require("../../POC_Opportunity/pageObjects/opportunity.js");
var common_functions = require('../../utility/common_functions/common_functions.js').common_functions;
var browser_utility = require('../../utility/browser_utility/browser_utility.js').browser_utility;
import opportunitypage from "../../POC_Opportunity/pageObjects/opportunity.js";
import leadpage from "../pageObjects/lead.js";
import { json_utility } from "../../utility/json_utility/json_utility.js";
const testDataInput = JSON.parse(JSON.stringify(require(`../resources/lead.json`)));

test.describe('Verify that lead sample is created', () => {
    var tc_field_Values;
    test.beforeEach(async ({ page }, testInfo) => {
        tc_field_Values = await json_utility.readJson(testDataInput, testInfo.title);
    });
    test('Verify that lead creation process', { tag: '@demo' }, async ({ page }, testInfo) => {
        test.setTimeout(360000);
        browser_utility.launchEnvironment(page);
        console.log(10)
        await common_functions.impersonateUser(page, tc_field_Values.username, tc_field_Values.password);
        await common_functions.closeAllOpenTabs(page, testInfo, "to close all the existing tabs");
        await common_functions.selectModuleApplauncher(page, tc_field_Values.appName);
        await page.waitForTimeout(3000);        
        let newOpportunityPage_found = new opportunitypage(page);
        let newleadPage_found = new leadpage(page);
        await newleadPage_found.clickNewbutton(page, testInfo, "Click on the New Button");
        await newleadPage_found.EnterLastName(page, testInfo, tc_field_Values.lastName, 'Entering the close date');
        await newleadPage_found.EnterCompanyName(page, testInfo, tc_field_Values.companyName, 'Select the opportunity type');  
        await newOpportunityPage_found.ClickOnSaveButton(page, testInfo, "Save", "Click On Save Button");
        await page.waitForTimeout(3000);
        await newleadPage_found.leadNameisVisible(page, testInfo, tc_field_Values.lastName, "Opportunity is created and visible");
    });

       test('Verify that lead creation process for testing', { tag: '@demo' }, async ({ page }, testInfo) => {
        test.setTimeout(360000);
        browser_utility.launchEnvironment(page);
        console.log(10)
        await common_functions.impersonateUser(page, tc_field_Values.username, tc_field_Values.password);
        await common_functions.closeAllOpenTabs(page, testInfo, "to close all the existing tabs");
        await common_functions.selectModuleApplauncher(page, tc_field_Values.appName);
        await page.waitForTimeout(3000);        
        let newOpportunityPage_found = new opportunitypage(page);
        let newleadPage_found = new leadpage(page);
        await newleadPage_found.clickNewbutton(page, testInfo, "Click on the New Button");
        await newleadPage_found.EnterLastName(page, testInfo, tc_field_Values.lastName, 'Entering the close date');
        await newleadPage_found.EnterCompanyName(page, testInfo, tc_field_Values.companyName, 'Select the opportunity type');  
        await newOpportunityPage_found.ClickOnSaveButton(page, testInfo, "Save", "Click On Save Button");
          await page.waitForTimeout(3000);
        await newleadPage_found.leadNameisVisible(page, testInfo, tc_field_Values.lastName, "Opportunity is created and visible");
    });
})