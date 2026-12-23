# Moneta — T-06 Personal Finance & Budget Tracker
A full-stack React/Vite + Express personal finance project, built for Software Project Training.
**Live:** https://moneta-web-production-171d6927.up.railway.app/

## Course deliverables
- [Design report: architecture, ER diagram and wireframes](docs/DESIGN.md)
- [REST API contract](docs/API.md)
- [Physical database schema](database/schema.sql)
- [Requirements/flow notes](docs/USE_CASES.md)
- [Development acceptance audit](docs/DEVELOPMENT.md)
- Source, tests and Railway Dockerfile in this repository.

## Run locally
Node.js 22+ and npm are required. Install dependencies with `npm install` followed by `npm run install:all` (see package.json), then copy backend/.env.example to backend/.env and choose a private JWT_SECRET of at least 32 characters. Set optional ADMIN_EMAIL and ADMIN_PASSWORD (12+ characters); the server creates an admin only when that email does not already exist. Never commit secrets. Run `npm run dev` and visit http://localhost:5173. Run `npm test --prefix backend`, `node --test frontend/tests/*.test.js`, and `npm run build --prefix frontend`.

Railway runs Dockerfile with a persistent database volume /data and JWT_SECRET configured in service variables. The build runs automated tests before deployment. SQLite data is retained; Drizzle ORM handles record CRUD. Google OAuth requires a valid client ID and authorized web origin.

## Git workflow
Feature work should be versioned with meaningful real commits; team members review, understand and commit their own contributions. The 20-commit/both-partner requirement is a team-history checkpoint, not something to artificially manufacture.
