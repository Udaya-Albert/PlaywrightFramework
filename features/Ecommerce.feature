Feature: Ecommerce Validation
    @Regression
    Scenario: Placing the Order
        Given  a login to Ecommerce application with "udayaalbert@gmail.com" and "Mytesting3@"
        When Add "ZARA COAT 3" to Cart
        Then Verify "ZARA COAT 3" is displayed in the Cart
        When Enter valid country and place the Order
        Then Verify order is present in Myorders page


    