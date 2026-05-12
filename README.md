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
- Backend: Python, FastAPI, SQLAlchemy
- Database: Microsoft SQL Server running in Docker
- Python database driver: `pymssql`
- Local static server: Python `http.server`
- TypeScript compiler: `typescript`

## Current App URLs

When running locally with the documented defaults:

- Frontend: http://127.0.0.1:5500/index.html
- Backend API root: http://127.0.0.1:8000/
- Products API: http://127.0.0.1:8000/api/products

## Quick Start

From the project root:

If this is your first time setting up a development project, read [Prerequisites for Beginners](docs/prerequisites.md) first.

```powershell
npm install

python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt

docker run -d --name ecocenter-sql `
  -e ACCEPT_EULA=Y `
  -e MSSQL_SA_PASSWORD=EcoCenter123! `
  -p 14333:1433 `
  mcr.microsoft.com/mssql/server:2022-latest

docker exec ecocenter-sql /opt/mssql-tools18/bin/sqlcmd `
  -S localhost `
  -U sa `
  -P "EcoCenter123!" `
  -C `
  -Q "IF DB_ID('ecocenterdb') IS NULL CREATE DATABASE ecocenterdb"

npx tsc
```

Start the backend:

```powershell
cd backend
..\.venv\Scripts\python.exe -m uvicorn main:app --host 127.0.0.1 --port 8000
```

Start the frontend in another terminal:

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

- The frontend loads from `frontend/index.html`.
- Product cards render from `GET /api/products`.
- If the database is empty, the backend seeds a few sample products.
- The cart works in browser memory.
- Product filtering and search work on the loaded product list.
- The registration form validates only in the frontend.
- The payment section is a UI mockup.

## Important Limitations

- There is no production authentication.
- The cart is not persisted to the database.
- The registration form does not currently call the backend.
- There are no automated tests yet.
- The SQL Server credentials are development-only defaults.
- The API surface is intentionally small and currently only exposes `/` and `/api/products`.

## Recommended Next Steps

See [Maintenance Notes](docs/maintenance-notes.md) for suggested senior-level cleanup tasks, including API design, data validation, real user registration, tests, and removing generated files from Git history if desired.
