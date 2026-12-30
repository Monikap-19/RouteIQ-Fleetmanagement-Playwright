@fleet
Feature: Fleet Management
//Login
  @positive @integration
  Scenario Outline: Positive - login and open Fleet Management
    Given User launches the browser
    And User logs out of the app
    When User enters the organization code "<org>"
    And User enters the email "<email>"
    And User enters the password "<password>"
    And User clicks the Sign in button
    And User clicks the hub "<hub>"
    And User clicks the Launch Operations Dashboard button
    And User completes the onboarding pages
    And User clicks the Fleet Management menu

    Examples:
      | org       | email                     | password       | hub                  |
      | MAH-LOGIX | testingteamkiaq@gmail.com | Testing@123456 | Bhiwandi central hub |


    Background:
      Given User is on the Fleet Management page
//Tabs
    @positive @functional
    Scenario Outline: Positive - <tab> tab shows the vehicle list
      When User clicks the "<tab>" tab
      Then Vehicle list should be shown

      Examples:
        | tab         |
        | All         |
        | Available   |

    @negative @functional
    Scenario Outline: Negative - <tab> tab has no vehicle
      When User clicks the "<tab>" tab
      Then Page should show the text "<message>"
      And No vehicle should be shown

      Examples:
        | tab         | message                                |
        | Assigned    | No vehicles match the selected filters |
        | On route    | No vehicles match the selected filters |
        | Delayed     | No vehicles match the selected filters |
        | Offline     | No vehicles match the selected filters |
        | Maintenance | No vehicles match the selected filters |
//Dropdown
    @positive @functional
    Scenario Outline: Positive - zone dropdown selects every option
      When User clicks the "<dropdown>" dropdown
      And User selects "<option1>" in the "<dropdown>" dropdown
      Then "<option1>" should be selected in the "<dropdown>" dropdown
      And User selects "<option2>" in the "<dropdown>" dropdown
      Then "<option2>" should be selected in the "<dropdown>" dropdown
      And User selects "<option3>" in the "<dropdown>" dropdown
      Then "<option3>" should be selected in the "<dropdown>" dropdown
      And User selects "<option4>" in the "<dropdown>" dropdown
      Then "<option4>" should be selected in the "<dropdown>" dropdown
      And User selects "<option5>" in the "<dropdown>" dropdown
      Then "<option5>" should be selected in the "<dropdown>" dropdown
      And User selects "<option6>" in the "<dropdown>" dropdown
      Then "<option6>" should be selected in the "<dropdown>" dropdown
      And User selects "<option7>" in the "<dropdown>" dropdown
      Then "<option7>" should be selected in the "<dropdown>" dropdown
      And User selects "<option8>" in the "<dropdown>" dropdown
      Then "<option8>" should be selected in the "<dropdown>" dropdown
      And User selects "<option9>" in the "<dropdown>" dropdown
      Then "<option9>" should be selected in the "<dropdown>" dropdown
      And User selects "<option10>" in the "<dropdown>" dropdown
      Then "<option10>" should be selected in the "<dropdown>" dropdown

      Examples:
        | dropdown  | option1    | option2     | option3   | option4 | option5   | option6   | option7 | option8      | option9              | option10      |
        | Hub Zones | Thane West | Navi Mumbai | New Delhi | Kolkata | Bengaluru | Hyderabad | Pune    | Bhiwandi Hub | Bhiwandi central hub | All Hub Zones |

    @positive @functional
    Scenario Outline: Positive - powertrain dropdown selects every option
      When User clicks the "<dropdown>" dropdown
      And User selects "<option1>" in the "<dropdown>" dropdown
      Then "<option1>" should be selected in the "<dropdown>" dropdown
      And User selects "<option2>" in the "<dropdown>" dropdown
      Then "<option2>" should be selected in the "<dropdown>" dropdown
      And User selects "<option3>" in the "<dropdown>" dropdown
      Then "<option3>" should be selected in the "<dropdown>" dropdown
      And User selects "<option4>" in the "<dropdown>" dropdown
      Then "<option4>" should be selected in the "<dropdown>" dropdown

      Examples:
        | dropdown    | option1 | option2 | option3 | option4         |
        | Powertrains | Diesel  | CNG     | EV      | All Powertrains |
//Export CSV
   @positive @functional
    Scenario Outline: Positive - export CSV
      When User waits for the Export CSV button
      And User clicks the Export CSV button
      Then A file ending with "<type>" should be downloaded

      Examples:
        | type |
        | .csv |
        
//Fillter vehicle
    @positive @functional
    Scenario Outline: Positive - filter vehicle number
      When User searches the vehicle number "<number>"
      Then That vehicle should be in the list

      Examples:
        | number    |
        | TN2AF1249 |

    @negative @functional
    Scenario Outline: Negative - filter wrong number
      When User searches the vehicle number "<number>"
      Then No vehicle should be shown

      Examples:
        | number     |
        | XX-00-0000 |
        | ABCDEFGH   |
        
//Add vehicle
    @positive @integration
    Scenario Outline: Positive - add vehicle
      When User clicks the Add vehicle button
      And User enters the registration number "<reg>"
      And User enters the model "<model>"
      And User clicks the fuel type "<power>"
      And User enters the payload capacity "<payload>"
      And User enters the volumetric capacity "<volume>"
      And User selects the body type "<bodyType>"
      And User enters the OBD unit "<obd>"
      And User enters the odometer reading "<odometer>"
      And User enters the fuel level "<fuel>"
      And User clicks the Home terminal node
      And User selects driver option "<driver>"
      And User selects corridor option "<corridor>"
      Then The corridor should be added
      And User clicks the Register button
      Then Vehicle should be saved

      Examples:
        | case           | reg        | model    | power  | payload | volume | bodyType | obd            | odometer | fuel | driver | corridor |
        | all fields     | TN-04-1794 | Tata ACE | Diesel | 1000    | 10     | Dry Van  | OBD-IN-88914-B | 0        | 100  | 1      | 1        |

    @negative @functional
    Scenario Outline: Negative - <case> should not be mandatory
      When User clicks the Add vehicle button
      And User enters the registration number "<reg>"
      And User enters the model "<model>"
      And User clicks the fuel type "<power>"
      And User enters the payload capacity "<payload>"
      And User enters the volumetric capacity "<volume>"
      And User selects the body type "<bodyType>"
      And User enters the OBD unit "<obd>"
      And User enters the odometer reading "<odometer>"
      And User enters the fuel level "<fuel>"
      And User clicks the Home terminal node
      And User selects driver option "<driver>"
      And User selects corridor option "<corridor>"
      And User clicks the Register button
      Then Vehicle should be saved

      Examples:
        | case           | reg        | model    | power  | payload | volume | bodyType | obd            | odometer | fuel | driver | corridor |
        | empty payload  | TN-04-1794 | Tata ACE | Diesel |         | 10     | Dry Van  | OBD-IN-88914-B | 0        | 100  | 1      | 1        |
        | empty volume   | TN-04-1794 | Tata ACE | Diesel | 1000    |        | Dry Van  | OBD-IN-88914-B | 0        | 100  | 1      | 1        |

    @negative @functional
    Scenario Outline: Negative - add vehicle <case>
      When User clicks the Add vehicle button
      And User enters the registration number "<reg>"
      And User enters the model "<model>"
      And User clicks the fuel type "<power>"
      And User enters the payload capacity "<payload>"
      And User enters the volumetric capacity "<volume>"
      And User selects the body type "<bodyType>"
      And User enters the OBD unit "<obd>"
      And User enters the odometer reading "<odometer>"
      And User enters the fuel level "<fuel>"
      And User clicks the Home terminal node
      And User selects driver option "<driver>"
      And User selects corridor option "<corridor>"
      And User clicks the Register button
      Then Add vehicle popup should stay open
      And Error message should contain "<error>"

      Examples:
        | case              | reg        | model    | power  | payload | volume | bodyType | obd            | odometer | fuel | driver | corridor | error                   |
        | empty number      |            | Tata ACE | Diesel | 1000    | 10     | Dry Van  | OBD-IN-88914-B | 0        | 100  | 1      | 1        | Please fill             |
        | empty model       | TN-04-1794 |          | Diesel | 1000    | 10     | Dry Van  | OBD-IN-88914-B | 0        | 100  | 1      | 1        | Please fill             |
        | zero payload      | TN-04-1794 | Tata ACE | Diesel | 0       | 10     | Dry Van  | OBD-IN-88914-B | 0        | 100  | 1      | 1        | greater than 0          |
        | fuel above 100    | TN-04-1794 | Tata ACE | Diesel | 1000    | 10     | Dry Van  | OBD-IN-88914-B | 0        | 150  | 1      | 1        | less than or equal\|100 |

        
// Add vehicle home terminal
    @negative @functional
    Scenario: Negative - Home terminal node dropdown
      When User clicks the Add vehicle button
      Then Home terminal node should open with options

      
//Add vehicle cancle button
    @negative @functional
    Scenario Outline: Negative - Cancel add vehicle
      When User clicks the Add vehicle button
      And User enters the registration number "<reg>"
      And User selects driver option "<driver>"
      And User selects corridor option "<corridor>"
      And User clicks the Cancel button
      Then Add vehicle popup should be closed
      When User clicks the Add vehicle button
      Then Driver should be "<name>"
      And The corridor should not be added

      Examples:
        | reg        | driver | corridor | name       |
        | TN-04-1794 | 1      | 1        | Unassigned |

        
//Edit vehicle
    @positive @integration
    Scenario Outline: Positive - edit the first vehicle
      When User clicks Edit on vehicle number <index> in the list
      And User changes the registration number to "<newNumber>"
      And User clicks the Save changes button
      Then Success message should be "<message>"
      And That vehicle should be in the list

      Examples:
        | index | newNumber  | message          |
        | 1     | TN-11-2586 | Vehicle updated. |

    @negative @functional
    Scenario Outline: Negative - edit with empty number
      When User clicks Edit on vehicle number <index> in the list
      And User changes the registration number to "<newNumber>"
      And User clicks the Save changes button
      Then Error message should contain "<error>"
      When User clicks the Cancel button
      Then That vehicle should be in the list

      Examples:
        | index | newNumber | error       |
        | 1     |           | Please fill |

        
//Delete vehicle
    @positive @integration
    Scenario Outline: Positive - delete the first vehicle
      When User clicks Delete on vehicle number <index> in the list
      Then Delete popup should show that vehicle number
      When User clicks the Yes Delete button
      Then Success message should be "<message>"
      And That vehicle should not be in the list

      Examples:
        | index | message          |
        | 1     | Vehicle deleted. |
        
  //Cancle delete

    @negative @functional
    Scenario Outline: Negative - cancel delete
      When User clicks Delete on vehicle number <index> in the list
      Then Delete popup should show that vehicle number
      When User clicks Cancel on the delete popup
      Then Delete popup should be closed
      And That vehicle should be in the list

      Examples:
        | index |
        | 1     |
        
//Side panel tabs
    @positive @ui
    Scenario Outline: Positive - side panel tabs
      When User clicks vehicle number <index> in the list
      And User clicks the "<first>" panel tab
      And User clicks the "<second>" panel tab
      And User clicks the "<third>" panel tab
      Then Page should show the text "<text>"

      Examples:
        | index | first       | second      | third   | text       |
        | 1     | Assignments | Maintenance | Details | Fuel level |
//Side panael below 
    @negative @functional
    Scenario Outline: Negative - <button> button
      When User clicks vehicle number <index> in the list
      And User scrolls down to the "<button>" button
      And User clicks the "<button>" button in the side panel
      Then A new page or popup should open

      Examples:
        | index | button          |
        | 1     | View Telematics |
        | 1     | Assign Dispatch |

   //Map
    @positive @ui
    Scenario Outline: Positive - drag the map
      When User clicks vehicle number <index> in the list
      And User drags the map
      Then Map should change

      Examples:
        | index |
        | 1 |

    @positive @ui
    Scenario Outline: Positive - zoom the map with mouse
      When User clicks vehicle number <index> in the list
      And User scrolls on the map
      Then Map should change

      Examples:
        | index |
        | 1 |

    @negative @ui
    Scenario Outline: Negative - map zoom button
      When User clicks vehicle number <index> in the list
      And User clicks the map zoom button
      Then Map should change

      Examples:
        | index |
        | 1 |
