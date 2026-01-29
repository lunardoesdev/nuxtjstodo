## ADDED Requirements

### Requirement: Bun-based scripts
The project SHALL provide development scripts that run using Bun.

#### Scenario: Development server
- **WHEN** the user runs `bun run dev`
- **THEN** the Nuxt development server starts successfully

### Requirement: bunx for scaffolding
The project SHALL use bunx for scaffolding and one-off tooling commands.

#### Scenario: Scaffolding usage
- **WHEN** the project is created or tooling commands are documented
- **THEN** bunx is the specified command runner
