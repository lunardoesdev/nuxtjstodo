## ADDED Requirements

### Requirement: Load todos from server
The app SHALL load todos from the server API on initial page render.

#### Scenario: Initial load
- **WHEN** the todo page renders
- **THEN** the system fetches the todo list from the server and displays it

## MODIFIED Requirements

### Requirement: Todo items can be created
The app SHALL allow users to add a new todo item with a text label via the server API.

#### Scenario: Add a valid todo
- **WHEN** the user submits a non-empty todo label
- **THEN** the system creates the item on the server and displays it in the list

### Requirement: Todo items can be completed
The app SHALL allow users to mark a todo item as complete and incomplete via the server API.

#### Scenario: Toggle completion
- **WHEN** the user toggles a todo item's completion control
- **THEN** the system updates the item on the server and reflects the new state

### Requirement: Todo items can be deleted
The app SHALL allow users to remove a todo item from the list via the server API.

#### Scenario: Delete an item
- **WHEN** the user activates the delete control for an item
- **THEN** the system deletes the item on the server and removes it from the list
