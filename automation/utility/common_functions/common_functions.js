const { test, expect } = require("@playwright/test");
const { timeout } = require("../../playwright.config");
const { verify } = require("crypto");

exports.common_functions = {
    constructor(tc_data_values, page, testInfo) {
        this.testInfo = testInfo;
        this.tc_data_values = tc_data_values;
        this.page = page;
    },

    /*#################################
    * createdby     : Sri Shankar Goud 
    * createdDate   : 23/03/2025
    * Description   : Method to login with given credentials
    * ############################################# */
    async impersonateUser(page, User, password) {
        try {
            if (!(await page.locator(`//span[contains(text(),"Logged in as")]`).isVisible())) {
                await page.locator('//input[@name="username"]').fill(User);
                await page.locator('//input[@id="password"]').fill(password);
                await page.locator('//input[@id="Login"]').click();
               // await page.locator('//input[@value="Okay"]').click();
            }

        }
        catch (e) {
            console.log(`User is already logged in or else, unable to login with the given user : ${User}`);
            return false;
        }
    },

    /* ########################################
    * Createdby    : Sri Shankar Goud 
    * CreatedDate  : 23/03/2025
    * Description  : method to open the desired app from the app launcher
    * ########################################### */
    async selectModuleApplauncher(page, appName) {
        try {
            if (await this.verify_element_is_displayed(page.locator(`//div[@class = "slds-icon-waffle"]`))) {
                await page.waitForTimeout(3000);
                await this.clickOnElement(page.locator('//div[@class = "slds-icon-waffle"]'));
                if (await this.verify_element_is_displayed(page.getByPlaceholder('Search apps and items...'))) {
                    await this.EnterDatainInputField(page.getByPlaceholder('Search apps and items...'), appName);
                    await this.clickOnElement(page.locator(`//*[@data-label="${appName}"]`).last());
                } else {
                    await this.clickOnElement(page.locator('//div[@class = "slds-icon-waffle"]'));
                    await this.EnterDatainInputField(page.getByPlaceholder('Search apps and items...'), appName);
                    await this.clickOnElement(page.locator(`//*[@data-label="${appName}"]`).first());
                }
            }
        }
        catch (e) {


        }
    },
    /* ####################################
    * Createdby    : Sri Shankar Goud 
    * CreatedDate  : 23/03/2025
    * Description  : method to check whether element is visible or not
    * ########################################### */
    async verify_element_is_displayed(element) {
        try {
            await element.waitFor({ state: 'visible', timeout: 20000 });
            if (await element.isVisible()) {
                return true;
            }
            else {
                console.log(`element : ${element} is not visible`);
                return false;
            }
        } catch (e) {
            console.log(`element : ${element} is not visible`);
            return false;
        }
    },
    /* ##########################################
    * Createdby    : Sri Shankar Goud 
    * CreatedDate  : 23/03/2025
    * Description  : method to click on the desired element 
    * ########################################### */
    async clickOnElement(element) {
        try {
            await element.waitFor({ state: 'visible', timeout: 30000 });
            await element.click();
            return true;
        } catch (e) {
            console.log(`element : ${element} is not clickable ${e}`);
            return false;
        }
    },
    /* ##########################################
     * Createdby    : Sri Shankar Goud 
     * CreatedDate  : 23/03/2025
     * Description  : method to click on the desired element 
     * ########################################### */
    async EnterDatainInputField(element, data) {
        try {
            await element.waitFor({ state: 'visible', timeout: 30000 });
            await element.fill(data);
            return true;
        } catch (e) {
            console.log(`not able to enter in the input field: ${element} : ${e}`);
            return false;
        }
    },
    /***********************************************************************************************
     * Created By       : Shankar goud
     * Created Date     : 23/03/2025
     * Description      : This method is used to update the test steps results on Allure report
     ***********************************************************************************************/

    async generateReport(page, testCaseInfo, result, description) {
        try {
            if (result) {
                await test.step(description, async () => {
                    testCaseInfo.attachments.push({
                        name: description,
                        body: await page.screenshot(
                            //{ path : './allure-results/'+description+'.png'}
                        ),
                        contentType: 'image/png'
                    });
                });
                return;
            } else {
                testCaseInfo.status = "failed";
                await test.step(description, async () => {
                    testCaseInfo.attachments.push({
                        name: 'Failed step - ' + description,
                        body: await page.screenshot(),
                        contentType: 'image/png'
                    });
                });
                console.log('Screenshot failed for: ' + description.toString());
                return;
            }
        } catch (e) {
            console.log(e);
        }
        return;
    },

    async closeAllOpenTabs(page, testInfo) {
        await page.waitForTimeout(3000);
        let countOfSubtabs;
        await page.keyboard.press('Shift+KeyW');
        let clickableXpath = page.locator("//div[contains(@class,'modal-footer')]/button[2]");
        await page.waitForTimeout(3000);
        if (await clickableXpath.isVisible()) {
            await this.clickOnElement(clickableXpath);
            await page.waitForTimeout(1000);
        }
        if (await this.verify_element_is_displayed(page.locator("//ul[contains(@class, 'tabBarItems')]/button[contains(@title, 'Close')][1]"))) {
            let closeButtonXpath = page.locator("//ul[contains(@class, 'tabBarItems')]/button[contains(@title, 'Close')]");
            countOfSubtabs = await closeButtonXpath.count();
            for (let i = 0; i < countOfSubtabs; i++) {
                await this.clickOnElement(page.locator("//ul[contains(@class, 'tabBarItems')]/button[contains(@title, 'Close')][1]"));
                }
            await this.generateReport(page, testInfo, true, 'Existing opened tabs closed successfully');
            return true;
        } else {
            console.log('No Subtabs open');
            await this.generateReport(page, testInfo, true, 'No more Subtabs open');
            return true;
        }
    }

}