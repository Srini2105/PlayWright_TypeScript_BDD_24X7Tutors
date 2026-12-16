@cookies
Feature: Cookie consent
  As a first-time visitor
  I want to be asked about cookies
  So that I can choose whether to accept them

  Background:
    Given I open the "Home" page as a first-time visitor

  @regression
  Scenario: Cookie banner is shown to first-time visitors
    Then the cookie banner is shown with "Accept" and "Later" buttons
    And the cookie banner links to "/Cookie-Policy"

  @regression
  Scenario: Choosing "Later" closes the cookie banner
    When I choose "Later" on the cookie banner
    Then the cookie banner is closed
