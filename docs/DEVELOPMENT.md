# D-5 Development acceptance — Moneta V7
Based on Software Project Training Phase 2 (Design) and Phase 3 (Development).

| Checkpoint | Implementation evidence |
|---|---|
| Architecture and layers | React presentation; Express controller; record service; Drizzle repository; SQL database. See DESIGN.md. |
| 5+ linked tables | 8 related tables plus OAuth replay nonce table; DDL in database/schema.sql. |
| ERD, normalization, physical design | DESIGN.md covers relationships, keys, types, constraints, indexes, and the controlled owner redundancy. |
| 12+ protected REST endpoints | 29 protected, 34 total, with contract in API.md. |
| Three CRUD business modules | Four: transactions, budgets, categories, savings goals; list/detail/create/update/delete. |
| JWT & bcrypt | Signed token, unique revocable session, password hashing; role/active checks. |
| RBAC | User and Administrator; only admin may view/edit/block/restore user accounts, and statistics. |
| Search/filter/pagination | Transactions search by title/category/note and type/month; all module lists support optional pagination. Transaction list has page controls. |
| Five-plus frontend pages | Welcome, login, registration, overview, transactions, budgets, goals, categories, reports, settings, admin; record detail and create/edit forms. |
| Router and guards | Hash routes with browser history; protected workspace requires verified session; admin navigation restricted by role. |
| Real API integration | Fetch client adds JWT, unwraps shared response, reports errors and handles expired sessions. |
| Forms and feedback | Client and Zod server validation, form busy states, empty lists, confirm deletion, success feedback. |
| Full two-role lifecycle | Automated integration tests against isolated in-memory database; regular and administrator CRUD, permissions and account management. |
| Git workflow | Meaningful code/design commits. Team-member contribution and review must be completed by real students; do not invent history. |

## Verification commands
- `npm test --prefix backend` — backend unit and HTTP integration tests.
- `node --test frontend/tests/*.test.js` — 6 frontend request/session tests.
- `npm run build --prefix frontend` — production compilation.
Local V7 verification: 28 backend unit/HTTP tests passed, all 6 frontend session/API tests passed, and the Vite production build succeeded. The Dockerfile runs all three before the release can start. This is not a claim of comprehensive end-to-end browser verification: the HTTP suite verifies role/business workflows against the real backend, while browser/manual tests are separately required.

## Deployment limits and decisions
- Existing production SQLite database retained instead of replacing it with PostgreSQL/MySQL. It has foreign keys and a Drizzle ORM mapping, but this differs from the example stack in the course slides.
- Email/password authentication is implemented. Google sign-in is intentionally unavailable until the operator supplies and authorizes a Google OAuth client ID.
- Configuration secrets remain in Railway environment variables. Live user data is not used as test data.
