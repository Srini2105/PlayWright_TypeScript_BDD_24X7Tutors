@home
Feature: Home page
  As a parent looking for tuition
  I want the home page to show the main courses and information
  So that I can quickly find what my child needs

  Background:
    Given I open the "Home" page

  @smoke
  Scenario: Home page loads securely
    Then the page is served over HTTPS
    And the page title contains "Tutors24x7"

  @smoke
  Scenario: Home page shows the hero banner and main sections
    Then the hero banner shows the "Enrol Now" and "Enquire Now" links
    And I can see these sections:
      | Our Popular Courses                          |
      | 11+ and GCSE Tuition in Timperley, Trafford |
      | What Parents Say                             |

  @regression
  Scenario: Hero carousel can be paused and moved to the next slide
    When I pause the hero carousel
    And I move the hero carousel to the next slide
    Then the hero carousel shows a different slide
    And the hero carousel can be played again
