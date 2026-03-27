const path = require('path');
const {common_functions} = require('../common_functions/common_functions');

exports.json_utility = {
async readJson(TestDataInput, testcaseName){
try {
    for(let i=0;i<TestDataInput.length;i++){
        if(TestDataInput[i].Test_Case_Name == testcaseName){
            return TestDataInput[i];
        }
    }

}
catch(e){
    console.log(`json file didn't find or encounter an error: ${e}`)
}
}
}