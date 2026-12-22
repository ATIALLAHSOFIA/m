# Moneta — T-06 Personal Finance & Budget Tracker

This repository documents the Moneta full-stack finance tracker for Software Project Training.

## Scope
- React/Vite frontend and an Express/SQLite backend
- bcrypt password hashing, JWT authentication, user/admin roles
- Transactions, categories and monthly budgets with CRUD
- Charts, filtering, CSV export, account management
- SRS, ER model, REST API contract and test plan

## Development workflow
1. Install Node.js 20+.
2. Download and extract the Moneta source ZIP attached in the project conversation.
3. In the project directory, run `npm install` and `npm run install:all`.
4. Copy `backend/.env.example` to `backend/.env` and set a unique 32+ character JWT_SECRET.
5. Start the application with `npm run dev`; open http://localhost:5173.
6. Run `npm test` and `npm run build --prefix frontend` once dependencies are installed.

## Coursework
The course requires ≥12 REST endpoints, ≥5 related SQL tables, 3 CRUD modules, 2 roles, ≥15 functional tests, ≥5 unit tests, ≥5 frontend screens, and ≥20 genuine Git commits by both partners.

**Status:** The source is packaged separately and has not yet been synced into this repository. This README does not claim the application has been deployed or tested. Team members must review, understand, and commit work they personally perform. AI assistance is permitted by the course but should not be misrepresented.
