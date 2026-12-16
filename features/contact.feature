@contact
Feature: Contact details
  As a parent
  I want to find phone numbers, email and branch details
  So that I can get in touch with the right centre

  @smoke
  Scenario: Contact page shows the flagship centre's details
    Given I open the "Contact Us" page
    Then the "Manchester" branch section shows these links:
      | 0161 697 4361          | tel:01616974361                 |
      | 07350 506886           | tel:07350506886                 |
      | tuition@Tutors24x7.com | mailto:tuition@Tutors24x7.com   |

  @regression
  Scenario Outline: Branch link in the top bar jumps to the "<branch>" section
    Given I open the "Home" page
    When I click the "<branch>" link in the header
    Then I am taken to "/contact-us#<anchor>"
    And the "<branch>" branch section is in view and mentions "<place>"

    Examples:
      | branch     | anchor     | place      |
      | Manchester | manchester | Timperley  |
      | Leeds      | leeds      | Morley     |
      | Birmingham | birmingham | Birmingham |
