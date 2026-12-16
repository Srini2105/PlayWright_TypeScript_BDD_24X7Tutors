@navigation
Feature: Site navigation
  As a parent
  I want clear menus and links on every page
  So that I can reach courses, help and contact details

  Background:
    Given I open the "Home" page

  @smoke
  Scenario: Main menu shows the top-level sections
    Then the main menu contains:
      | Home       |
      | Courses    |
      | 11+        |
      | GCSE       |
      | Services   |
      | Store      |
      | Offers     |
      | Contact Us |

  @regression
  Scenario Outline: Opening "<link>" from the "<menu>" menu
    When I open the "<menu>" menu
    And I choose "<link>" from the menu
    Then I am taken to "<path>"

    Examples:
      | menu     | link                    | path                               |
      | Courses  | Our GCSE Courses        | /gcse-courses                      |
      | Courses  | Year 4 - 11+ Foundation | /courses/year4-11plus-foundation   |
      | 11+      | 11+ Mock Exams          | /mock-exams/Trafford               |
      | Services | FAQs                    | /faq                               |

  @regression
  Scenario: Parent login link in the header opens the login page
    When I click the "Parent login" link in the header
    Then I am taken to "/parent-login"

  @regression
  Scenario Outline: Footer link "<link>" goes to the right page
    Then the footer link "<link>" points to "<path>"

    Examples:
      | link                 | path                  |
      | Our 11+ Courses      | /courses              |
      | Our GCSE Courses     | /gcse-courses         |
      | FAQs                 | /faq                  |
      | Contact Us           | /contact-us           |
      | Privacy Policy       | /Privacy-Policy       |
      | Terms & Conditions   | /Terms-and-conditions |
      | Cookie Policy        | /Cookie-Policy        |
