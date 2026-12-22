# Roles and use cases

```mermaid
flowchart LR
  User[Regular User] --> Auth([Register and Log in])
  User --> Tx([Manage Transactions])
  User --> Budget([Set Monthly Budgets])
  User --> Category([Manage Categories])
  User --> Stats([View Spending Summary])
  Admin[Administrator] --> Accounts([Manage Users])
  Admin --> Stats
```

**Regular user** manages only personal data. **Administrator** has additional account-management rights. Private routes require a valid JWT. Permission checks must run on the backend, not just in the navigation UI.
