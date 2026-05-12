# Setup and Running

This guide assumes Windows PowerShell.

If this is your first time setting up the project, read [Prerequisites for Beginners](prerequisites.md) before following this guide. If any technical words are unclear, check [Key Terms](key-terms.md).

## Prerequisites

For the current static demo, install these first:

- Node.js and npm
- Python 3.12 or newer
- Git
- PyCharm, recommended for trainees

Docker Desktop is only needed if you want to work on the optional backend/database flow.

## Install Node Dependencies

From the project root:

```powershell
npm install
```

This installs TypeScript.

## Install Python Dependencies

Create a virtual environment:

```powershell
python -m venv .venv
```

If `python` is not available on PATH, use the Python executable installed on your machine.

Install backend dependencies:

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

## Run the Current Static Demo

The current UI demo uses mock data from `frontend/main.ts`. It does not need the backend, SQL Server, or Docker.

Compile TypeScript:

```powershell
npx tsc
```

Start the frontend:

```powershell
cd frontend
..\.venv\Scripts\python.exe -m http.server 5500 --bind 127.0.0.1
```

Open:

```text
http://127.0.0.1:5500/index.html
```

Main demo pages:

- http://127.0.0.1:5500/index.html
- http://127.0.0.1:5500/materiales.html
- http://127.0.0.1:5500/recoleccion.html
- http://127.0.0.1:5500/registro.html
- http://127.0.0.1:5500/pago.html

## Optional: Start SQL Server with Docker

This is only needed for backend/API work.

Start the container:

```powershell
docker run -d --name ecocenter-sql `
  -e ACCEPT_EULA=Y `
  -e MSSQL_SA_PASSWORD=EcoCenter123! `
  -p 14333:1433 `
  mcr.microsoft.com/mssql/server:2022-latest
```

If the container already exists, start it instead:

```powershell
docker start ecocenter-sql
```

Create the database:

```powershell
docker exec ecocenter-sql /opt/mssql-tools18/bin/sqlcmd `
  -S localhost `
  -U sa `
  -P "EcoCenter123!" `
  -C `
  -Q "IF DB_ID('ecocenterdb') IS NULL CREATE DATABASE ecocenterdb"
```

## Optional: Run the Backend

The current demo does not call the backend. Run this only if you are working on API/database features.

```powershell
cd backend
..\.venv\Scripts\python.exe -m uvicorn main:app --host 127.0.0.1 --port 8000
```

Expected backend URLs:

```text
http://127.0.0.1:8000/
http://127.0.0.1:8000/api/products
```

## Verify Everything Works

Check the frontend:

```powershell
Invoke-WebRequest http://127.0.0.1:5500/index.html
```

Expected result: status code `200`.

Then open the frontend in the browser and confirm product cards render on `materiales.html`.

## Stop the Project

Stop backend and frontend by pressing `Ctrl+C` in each terminal.

Stop the database container:

```powershell
docker stop ecocenter-sql
```

## Environment Override

By default, the backend uses:

```text
mssql+pymssql://sa:EcoCenter123!@127.0.0.1:14333/ecocenterdb
```

To use another database, set `DATABASE_URL` before starting the backend:

```powershell
$env:DATABASE_URL = "mssql+pymssql://user:password@host:port/database"
```
