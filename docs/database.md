# Database Guide

The project uses Microsoft SQL Server through SQLAlchemy.

## Local Database

Recommended local setup uses Docker:

```powershell
docker run -d --name ecocenter-sql `
  -e ACCEPT_EULA=Y `
  -e MSSQL_SA_PASSWORD=EcoCenter123! `
  -p 14333:1433 `
  mcr.microsoft.com/mssql/server:2022-latest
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

## Connection String

Default connection in `backend/database.py`:

```text
mssql+pymssql://sa:EcoCenter123!@127.0.0.1:14333/ecocenterdb
```

Override it with:

```powershell
$env:DATABASE_URL = "mssql+pymssql://user:password@host:port/database"
```

## Tables

Tables are created by SQLAlchemy from `backend/models.py`.

Current model classes:

| Model | Table | Purpose |
| --- | --- | --- |
| `Usuario` | `Usuario` | Stores user information. |
| `Producto` | `Producto` | Stores recyclable materials and eco-products. |
| `Compra` | `Compra` | Intended to store purchases/orders. |
| `Metodo_Pago` | `Metodo_Pago` | Intended to store payment method descriptions. |

## Seed Data

`backend/main.py` seeds initial products when `/api/products` is called and the `Producto` table is empty.

Current seed examples:

- Botella PET 1L
- Carton Corrugado
- Bolsas Biodegradables

## Current Database Limitations

- There are no migration files.
- `create_all` creates tables but does not safely evolve schema changes.
- Seed data is embedded in the API file.
- No production-safe credentials are configured.
- Some tables are modeled for future use but not yet used by active routes.

## Recommended Improvements

- Add Alembic migrations.
- Move seed data into a seed script.
- Add indexes and constraints intentionally.
- Add real request/response schemas for inserts.
- Use `.env` for local configuration and never commit real credentials.
