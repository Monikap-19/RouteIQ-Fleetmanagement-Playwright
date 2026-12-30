@login
Feature: Login
//Login
  @positive @integration
  Scenario Outline: Positive - valid login
    Given User launches the browser
    And User logs out of the app
    When User enters the organization code "<org>"
    And User enters the email "<email>"
    And User enters the password "<password>"
    And User clicks the Sign in button
    Then Page should show the text "<text>"

    Examples:
      | org       | email                     | password       | text                   |
      | MAH-LOGIX | testingteamkiaq@gmail.com | Testing@123456 | Select operational hub |

  @positive @integration
  Scenario Outline: Positive - select the primary hub
    Given User launches the browser
    And User logs out of the app
    When User enters the organization code "<org>"
    And User enters the email "<email>"
    And User enters the password "<password>"
    And User clicks the Sign in button
    Then Page should show the text "<title>"
    When User clicks the hub "<hub>"
    And User clicks the Launch Operations Dashboard button
    Then Login URL should match "<url>"

    Examples:
      | org       | email                     | password       | title                  | hub                  | url             |
      | MAH-LOGIX | testingteamkiaq@gmail.com | Testing@123456 | Select operational hub | Bhiwandi central hub | app\|onboarding |
//Hub selection
  @positive @integration
  Scenario Outline: Positive - select the secondary hub
    Given User launches the browser
    And User logs out of the app
    When User enters the organization code "<org>"
    And User enters the email "<email>"
    And User enters the password "<password>"
    And User clicks the Sign in button
    Then Page should show the text "<title>"
    When User clicks the hub "<hub>"
    And User clicks the Launch Operations Dashboard button
    Then Login URL should match "<url>"

    Examples:
      | org       | email                     | password       | title                  | hub        | url             |
      | MAH-LOGIX | testingteamkiaq@gmail.com | Testing@123456 | Select operational hub | Pallavaram | app\|onboarding |

  @negative @ui
  Scenario Outline: Negative - no Back button on the hub screen
    Given User launches the browser
    And User logs out of the app
    When User enters the organization code "<org>"
    And User enters the email "<email>"
    And User enters the password "<password>"
    And User clicks the Sign in button
    Then Page should show the text "<title>"
    And Page should not have the "<button>" button

    Examples:
      | org       | email                     | password       | title                  | button |
      | MAH-LOGIX | testingteamkiaq@gmail.com | Testing@123456 | Select operational hub | Back   |

  @negative @functional
  Scenario Outline: Negative - <case>
    Given User launches the browser
    And User logs out of the app
    When User enters the organization code "<org>"
    And User enters the email "<email>"
    And User enters the password "<password>"
    And User clicks the Sign in button
    Then Page should show the text "<text>"
    And Login error should be "<error>"

    Examples:
      | case           | org        | email                     | password       | text               | error                                          |
      | empty org code |            | testingteamkiaq@gmail.com | Testing@123456 | Sign in to RouteIQ | Please fill\|not allowed to be empty\|required |
      | empty email    | MAH-LOGIX  |                           | Testing@123456 | Sign in to RouteIQ | Please fill\|not allowed to be empty\|required |
      | empty password | MAH-LOGIX  | testingteamkiaq@gmail.com |                | Sign in to RouteIQ | Please fill\|not allowed to be empty\|required |
      | wrong password | MAH-LOGIX  | testingteamkiaq@gmail.com | Wrong@123      | Sign in to RouteIQ | invalid\|incorrect\|password                   |
      | wrong org code | WRONG-CODE | testingteamkiaq@gmail.com | Testing@123456 | Sign in to RouteIQ | organi\|invalid                                |

 //Continue with sso
  @negative @functional @manual
  Scenario Outline: Negative - Continue with SSO
    Given User launches the browser
    And User logs out of the app
    When User clicks on Continue with SSO
    Then Login URL should match "<url>"
    And SSO login should open "<page>"

    Examples:
      | url                 | page                   |
      | accounts.google.com | Select operational hub |
