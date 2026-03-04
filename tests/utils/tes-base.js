const base = require('@playwright/test')

exports.customtest = base.test.extend({
    testDataForOrder :
    {
    userName : "udayaalbert@gmail.com",
    password : "Mytesting3@",
    productName : "ZARA COAT 3"
    }
})