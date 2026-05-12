# Eco Center

Eco Center is a small educational web application for a local recycling and sustainable marketplace. The application lets users browse recyclable materials and eco-products, filter/search products, add items to a cart, view a collection point map, fill out a registration form, and review a simple payment summary.

This project was originally created as a junior/student project. The current structure keeps the original simple stack, but organizes the code so a maintainer can understand, run, and extend it more easily.

## Documentation Index

- [Prerequisites for Beginners](docs/prerequisites.md)
- [Key Terms](docs/key-terms.md)
- [Project Structure](docs/project-structure.md)
- [Setup and Running](docs/setup-and-running.md)
- [Backend Guide](docs/backend.md)
- [Frontend Guide](docs/frontend.md)
- [Database Guide](docs/database.md)
- [Maintenance Notes](docs/maintenance-notes.md)

## Stack

- Frontend: HTML, CSS, TypeScript, compiled JavaScript
- Demo data: mock data in `frontend/main.ts`
- Backend: Python, FastAPI, SQLAlchemy. Kept in the repo as a future/API reference, but not required for the current demo UI.
- Database: Microsoft SQL Server running in Docker. Optional for backend work, not required for the current demo UI.
- Python database driver: `pymssql`
- Local static server: Python `http.server`
- TypeScript compiler: `typescript`

## Current App URLs

When running locally with the documented defaults:

- Frontend: http://127.0.0.1:5500/index.html
- Materials page: http://127.0.0.1:5500/materiales.html
- Collection page: http://127.0.0.1:5500/recoleccion.html
- Seller registration: http://127.0.0.1:5500/registro.html
- Demo payment: http://127.0.0.1:5500/pago.html

## Quick Start

From the project root:

If this is your first time setting up a development project, read [Prerequisites for Beginners](docs/prerequisites.md) first.

```powershell
npm install

python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt

npx tsc
```

Start the frontend:

```powershell
cd frontend
..\.venv\Scripts\python.exe -m http.server 5500 --bind 127.0.0.1
```

Then open:

```text
http://127.0.0.1:5500/index.html
```

For more complete setup details, see [Setup and Running](docs/setup-and-running.md).

## What Works Today

- The frontend is split into multiple pages under `frontend/`.
- Product cards render from mock data in `frontend/main.ts`.
- The current demo does not require the backend or database.
- The cart persists in browser `localStorage`.
- Product filtering and search work on the loaded product list.
- The registration form validates only in the frontend.
- The payment section is a UI mockup.

## Important Limitations

- There is no production authentication.
- The cart is not persisted to the database.
- The registration form does not currently call the backend.
- There are no automated tests yet.
- The backend/database files are optional for future work and are not used by the current static demo.

## Recommended Next Steps

See [Maintenance Notes](docs/maintenance-notes.md) for suggested senior-level cleanup tasks, including API design, data validation, real user registration, tests, and removing generated files from Git history if desired.
