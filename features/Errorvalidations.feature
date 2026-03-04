Feature: Ecommerce validations
    @Validation
    @Foo
    Scenario Outline: Placing the Order
        Given  a login to Ecommerce application with "<email>" and "<password>"
        Then Verify error message "Incorrect email or password." is displayed for invalid login
        Examples:
            | email                      | password    |
            | udayaalbert@gmail.com      | Mytesting3@ |
            | udayaalberts@gmail.com     | Error3@     |