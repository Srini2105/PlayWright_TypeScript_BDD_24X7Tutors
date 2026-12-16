@faq
Feature: Frequently asked questions
  As a parent
  I want to search and filter the FAQs
  So that I can find answers without contacting the centre

  Background:
    Given I open the "FAQ" page

  @smoke
  Scenario: FAQ page shows the question categories
    Then the FAQ categories are:
      | All Questions       |
      | Registration        |
      | Courses & Tuition   |
      | Mock Exams          |
      | Purchase & Payments |
      | Offers              |
      | Support & Contact   |
    And "All Questions" is the selected category

  @regression
  Scenario: Searching shows only matching questions
    When I search the FAQs for "registration fee"
    Then only these questions are shown:
      | Is there a registration fee? |

  @regression
  Scenario: Searching for something with no answers
    When I search the FAQs for "zzzz-no-such-question"
    Then no questions are shown
    And I see the message "No results found"

  @regression
  Scenario: Filtering by a category
    When I choose the "Mock Exams" category
    Then "Mock Exams" is the selected category
    And every question shown is in the "Mock Exams" category

  @regression
  Scenario: Opening a question shows its answer
    Then the answer to "How do I register my child?" is hidden
    When I open the question "How do I register my child?"
    Then the answer to "How do I register my child?" contains "registration form"
