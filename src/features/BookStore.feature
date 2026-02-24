Feature: Book Store Management

Scenario: Search the book with multiple results
    Given I navigate to the book store
    When I input "design" into the BookStore search box
    Then I should see multiple books related to "design" in the BookStore results

