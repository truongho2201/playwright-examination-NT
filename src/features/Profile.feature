Feature: Profile Management

Background:
    Given Login by API with valid credentials
        And I add a book with title "Learning JavaScript Design Patterns" with ISBN "9781449331818" to my collection

Scenario: Delete a book from the collection
    Given I navigate to the book store
    When I access to Login page
    Then I login with valid credentials
        And I stay on the profile page after login successfully
    When I input "Learning JavaScript Design Patterns" into the Profile search box
    Then I should see multiple books related to "Learning JavaScript Design Patterns" in the Profile results
    When I click on the delete icon for "Learning JavaScript Design Patterns"
        And I click on OK button of confirmation modal
        And I click on OK button of alert to confirm deletion
    Then I should not see "Learning JavaScript Design Patterns" in the Profile results  