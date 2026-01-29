## ADDED Requirements

### Requirement: List todos
The system SHALL expose an API endpoint that returns all todos.

#### Scenario: Fetch todos
- **WHEN** the client requests the list endpoint
- **THEN** the system returns the full todo collection

### Requirement: Create todo
The system SHALL expose an API endpoint to create a new todo.

#### Scenario: Create a todo
- **WHEN** the client submits a todo with a text label
- **THEN** the system stores the todo and returns the created item

### Requirement: Update todo
The system SHALL expose an API endpoint to update a todo's completion state.

#### Scenario: Toggle completion
- **WHEN** the client requests an update for a todo's completion
- **THEN** the system persists the change and returns the updated item

### Requirement: Delete todo
The system SHALL expose an API endpoint to delete a todo.

#### Scenario: Delete an item
- **WHEN** the client requests deletion for a todo
- **THEN** the system removes the todo and confirms the deletion
