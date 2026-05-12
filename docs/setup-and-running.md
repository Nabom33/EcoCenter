# Setup and Running

This guide assumes Windows PowerShell and Docker Desktop.

If this is your first time setting up the project, read [Prerequisites for Beginners](prerequisites.md) before following this guide. If any technical words are unclear, check [Key Terms](key-terms.md).

## Prerequisites

Install these first:

- Node.js and npm
- Python 3.12 or newer
- Docker Desktop
- Git
- PyCharm, recommended for trainees

The project also uses SQL Server inside Docker.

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

## Start SQL Server with Docker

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

## Compile TypeScript

From the project root:

```powershell
npx tsc
```

This compiles:

```text
frontend/main.ts -> frontend/main.js
```

The browser loads `main.js`, so run this after changing `main.ts`.

## Run the Backend

Open a terminal at the project root:

```powershell
cd backend
..\.venv\Scripts\python.exe -m uvicorn main:app --host 127.0.0.1 --port 8000
```

Expected backend URLs:

- http://127.0.0.1:8000/
- http://127.0.0.1:8000/api/products

## Run the Frontend

Open a second terminal at the project root:

```powershell
cd frontend
..\.venv\Scripts\python.exe -m http.server 5500 --bind 127.0.0.1
```

Open:

```text
http://127.0.0.1:5500/index.html
```

## Verify Everything Works

Check the API:

```powershell
Invoke-RestMethod http://127.0.0.1:8000/api/products
```

Expected result: a JSON array of products.

Check the frontend:

```powershell
Invoke-WebRequest http://127.0.0.1:5500/index.html
```

Expected result: status code `200`.

Then open the frontend in the browser and confirm product cards render under "Productos y Materiales".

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
