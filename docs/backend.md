# Backend Guide

The backend is a FastAPI application using SQLAlchemy to connect to SQL Server.

## Entry Point

The active backend entry point is:

```text
backend/main.py
```

Run it with:

```powershell
cd backend
..\.venv\Scripts\python.exe -m uvicorn main:app --host 127.0.0.1 --port 8000
```

## Main Responsibilities

`backend/main.py` currently:

- Creates the FastAPI app.
- Enables CORS for the local frontend on port `5500`.
- Calls `models.Base.metadata.create_all(bind=engine)` to create missing tables.
- Defines a health/welcome route at `/`.
- Defines a products API route at `/api/products`.
- Seeds a few initial products if the product table is empty.

## API Routes

### `GET /`

Returns a simple welcome message:

```json
{
  "mensaje": "Bienvenida a la API de EcoCenter"
}
```

### `GET /api/products`

Returns products in the shape expected by the frontend:

```json
[
  {
    "id": 1,
    "nombre": "Botella PET 1L",
    "tipo": "residuo",
    "precio": 12.0,
    "unidad": "kg",
    "desc": "PET lavado y sin etiquetas.",
    "img": "https://..."
  }
]
```

The frontend expects these field names exactly:

- `id`
- `nombre`
- `tipo`
- `precio`
- `unidad`
- `desc`
- `img`

## Database Connection

The connection is configured in:

```text
backend/database.py
```

Default local connection:

```text
mssql+pymssql://sa:EcoCenter123!@127.0.0.1:14333/ecocenterdb
```

This can be overridden with:

```powershell
$env:DATABASE_URL = "mssql+pymssql://user:password@host:port/database"
```

## Models

The SQLAlchemy models live in:

```text
backend/models.py
```

Current models:

- `Usuario`
- `Producto`
- `Compra`
- `Metodo_Pago`

The currently used route is product-focused. The user, purchase, and payment models are present for future features.

## Schemas

`backend/schemas.py` contains Pydantic models from the original project. It is not heavily used yet. As the API grows, request and response schemas should move there instead of returning ad hoc dictionaries from route handlers.

## Notes for Future Backend Work

- Move seed data out of `main.py` into a dedicated seed script or migration.
- Add proper Pydantic request/response schemas.
- Add routes for user registration, purchases, and payment methods.
- Add validation and error handling.
- Add automated tests for routes and database behavior.
- Consider Alembic for database migrations instead of relying on `create_all`.
