# Moneta — T-07 Personal Finance & Budget Tracker
A full-stack React/Vite + Express personal finance project, built for Software Project Training.
**Live:** https://moneta-web-production-171d6927.up.railway.app/

## Features
- **Track finances** — Record income and expenses with customizable categories
- **Budget management** — Set monthly budget limits per category
- **Savings goals** — Track progress toward financial targets
- **Spending reports** — Visualize cash flow with charts and summary stats
- **Multi-language** — Support for English, Arabic (RTL), and Chinese
- **Dark/light theme** — Toggle theme with persistent preferences
- **CSV export** — Download transaction history for external analysis
- **Admin panel** — User management, role assignment, account control
- **Google OAuth** — Optional social login integration

## Technology stack
| Tier | Stack |
|---|---|
| Presentation | React 18.3, Vite 6.1, Recharts, Lucide Icons |
| Business | Node.js, Express 4.21, Zod validation |
| Data | SQLite, Drizzle ORM, bcrypt, JWT |
| Security | Helmet.js, express-rate-limit, session management |

## Demo
![Moneta Dashboard](frontend/public/moneta-workspace.webp)

## Course deliverables
- [Design report: architecture, ER diagram and wireframes](docs/DESIGN.md)
- [REST API contract](docs/API.md)
- [Physical database schema](database/schema.sql)
- [Requirements/flow notes](docs/USE_CASES.md)
- [Development acceptance audit](docs/DEVELOPMENT.md)
- Source, tests and Railway Dockerfile in this repository.

## Run locally
Node.js 22+ and npm are required. Install dependencies with `npm install` followed by `npm run install:all` (see package.json), then copy backend/.env.example to backend/.env and choose a private JWT_SECRET of at least 32 characters. Set optional ADMIN_EMAIL and ADMIN_PASSWORD (12+ characters); the server creates an admin only when that email does not already exist. Never commit secrets. Run `npm run dev` and visit http://localhost:5173.

Run `npm test --prefix backend` for backend unit and HTTP integration tests. Run `node --test frontend/tests/*.test.js` for frontend session/API tests. Run `npm run build --prefix frontend` for production compilation.

The Dockerfile runs all three before the release can start. This is not a claim of comprehensive end-to-end browser verification: the HTTP suite verifies role/business workflows against the real backend, while browser/manual tests are separately required.

Railway runs Dockerfile with a persistent database volume /data and JWT_SECRET configured in service variables. The build runs automated tests before deployment. SQLite data is retained; Drizzle ORM handles record CRUD. Google OAuth requires a valid client ID and authorized web origin.

## Git workflow
Feature work should be versioned with meaningful real commits; team members review, understand and commit their own contributions. The 20-commit/both-partner requirement is a team-history checkpoint, not something to artificially manufacture.
