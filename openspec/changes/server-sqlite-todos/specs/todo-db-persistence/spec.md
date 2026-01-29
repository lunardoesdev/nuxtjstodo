## ADDED Requirements

### Requirement: SQLite database persistence
The system SHALL persist todos in a local SQLite database using `better-sqlite3`.

#### Scenario: Data survives restart
- **WHEN** the server restarts
- **THEN** previously created todos remain available

### Requirement: Database schema initialization
The system SHALL create the todos table if it does not exist at startup.

#### Scenario: First boot
- **WHEN** the server starts with no existing database file
- **THEN** the database and todos table are created automatically

### Requirement: Database file location
The system SHALL store the SQLite database file under a local data directory.

#### Scenario: Database path
- **WHEN** the server writes to the database
- **THEN** the file is created in the configured data directory
