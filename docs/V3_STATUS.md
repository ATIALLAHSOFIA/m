# MONETA V3 — development and verification record

The local V3 archive contains the violet React interface, local generated background, Express REST API, JWT revocation, savings goals, reports and SQLite database. This GitHub repository currently contains the shared planning documents, database schema and validation helper/tests. The remaining files must be uploaded from the V3 archive.

## Verified
- Seven dependency-free Node unit tests passed.
- SQLite initialized seven tables; foreign-key enforcement and savings-goal cascade passed.
- Backend JS and React JSX syntax checks passed.

## Blockers
- npm registry DNS failed (EAI_AGAIN); full HTTP tests and Vite build cannot run until dependencies are installed.
- Direct Git push is unavailable in the development environment.
- End-to-end browser testing, final presentation screenshots and the students' genuine individual contributions remain open.

## Next steps
Upload the V3 archive contents to the repository, install dependencies, run the tests and production build, verify the UI at desktop and mobile widths, fix observed defects, and complete the final report and presentation with actual screenshots and contribution records.

AI assistance was used; the course requires both students to understand and explain their implementation.
