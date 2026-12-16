@courses
Feature: Course listings
  As a parent
  I want to see the courses available for my child's year group
  So that I can choose one and read its details

  @smoke
  Scenario Outline: "<page>" page lists its courses
    Given I open the "<page>" page
    Then the page heading is "<heading>"
    And these courses are listed:
      | <first course> |
      | <last course>  |
    And every course has a "View Details" link

    Examples:
      | page         | heading          | first course             | last course              |
      | 11+ Courses  | Our 11+ Courses  | Year 3: 11+ Introduction | Year 5: 11+ Preparation  |
      | GCSE Courses | Our GCSE Courses | Year 7 - Foundation      | Year 10 - FastForward    |

  @regression
  Scenario: Opening a course's details
    Given I open the "11+ Courses" page
    When I open the details for the "Year 4: 11+ Foundation" course
    Then I am taken to "/courses/year4-11plus-foundation"
