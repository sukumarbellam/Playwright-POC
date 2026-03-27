const { env_setting } = require('./env_setting_constants');
const { setting_config } = require('../..//utility/ENV');
const ignoreCase = require("ignore-case");
 
exports.browser_utility = {
    launchEnvironment: async function (page) {
        let url = '';
 
        if (ignoreCase.equals(setting_config.environment, 'QA'))
            url = env_setting.APP_URL_QA;

 
        await page.goto(url);
        return url;
    }
};