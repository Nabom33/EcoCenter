# Key Terms

This glossary explains words a trainee should understand before working on Eco Center.

## API

An API is a way for one program to talk to another program.

In this project, the frontend talks to the backend API:

```text
GET http://127.0.0.1:8000/api/products
```

That API returns product data as JSON.

## Backend

The backend is the server-side part of the application.

In Eco Center, the backend lives in:

```text
backend/
```

It uses Python, FastAPI, SQLAlchemy, and SQL Server.

## Frontend

The frontend is the part the user sees in the browser.

In Eco Center, the frontend lives in:

```text
frontend/
```

It uses HTML, CSS, TypeScript, and JavaScript.

## Framework

A framework is a tool that gives structure and ready-made features for building software.

FastAPI is the backend framework in this project. It helps define web routes like:

```text
GET /api/products
```

## Library

A library is reusable code that helps with a specific task.

Examples in this project:

- SQLAlchemy helps Python talk to the database.
- TypeScript helps catch JavaScript mistakes before running the app.

## Localhost

`localhost` means "this computer".

These two addresses usually mean the same local machine:

```text
localhost
127.0.0.1
```

Eco Center runs locally at:

```text
http://127.0.0.1:5500/index.html
http://127.0.0.1:8000/api/products
```

## Port

A port is a number that tells the computer which local service to use.

In this project:

| Port | Used by |
| --- | --- |
| `5500` | Frontend static server |
| `8000` | FastAPI backend |
| `14333` | SQL Server Docker container exposed to the host machine |
| `1433` | SQL Server port inside the Docker container |

## Static Server

A static server serves files without changing them.

The frontend is served with:

```powershell
python -m http.server 5500
```

That serves files like:

- `index.html`
- `style.css`
- `main.js`

## JSON

JSON is a text format for sending structured data.

Example:

```json
{
  "nombre": "Botella PET 1L",
  "precio": 12
}
```

The backend sends JSON to the frontend.

## Database

A database stores application data.

Eco Center uses SQL Server. Product data is stored in the `Producto` table.

## SQL Server

SQL Server is the database engine used by this project.

It stores tables such as:

- `Usuario`
- `Producto`
- `Compra`
- `Metodo_Pago`

## Docker

Docker runs software in isolated containers.

This project uses Docker to run SQL Server locally without installing SQL Server directly on Windows.

## Container

A container is a lightweight isolated environment created by Docker.

In this project, the SQL Server container is named:

```text
ecocenter-sql
```

## Image

A Docker image is the template used to create a container.

This project uses:

```text
mcr.microsoft.com/mssql/server:2022-latest
```

## Virtual Environment

A Python virtual environment keeps project dependencies separate from the rest of the computer.

This project uses:

```text
.venv/
```

Dependencies are installed with:

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

## Dependency

A dependency is external code the project needs.

Python dependencies are listed in:

```text
requirements.txt
```

Node dependencies are listed in:

```text
package.json
```

## TypeScript

TypeScript is JavaScript with extra type checking.

In this project, developers edit:

```text
frontend/main.ts
```

Then compile it into:

```text
frontend/main.js
```

The browser runs `main.js`, not `main.ts`.

## Compile

Compile means converting source code into another form that can run.

In this project:

```powershell
npx tsc
```

converts TypeScript into JavaScript.

## CORS

CORS is a browser security rule that controls whether one website can call an API from another address.

In this project:

- frontend runs on port `5500`
- backend runs on port `8000`

Because they are different ports, the backend must allow the frontend through CORS.

## ORM

ORM means Object Relational Mapper.

It lets Python classes represent database tables.

In this project, SQLAlchemy maps classes like `Producto` to SQL Server tables.

## Endpoint

An endpoint is a specific API URL.

Example:

```text
/api/products
```

The full local URL is:

```text
http://127.0.0.1:8000/api/products
```

## Route

A route is backend code that responds to an endpoint.

Example in FastAPI:

```python
@app.get("/api/products")
def productos():
    ...
```

## Seed Data

Seed data is initial data inserted into a database so the app has something to show.

Eco Center seeds a few products if the product table is empty.

## Git

Git tracks changes to project files.

Useful commands:

```powershell
git status
git diff
```

## Repository

A repository is a project folder tracked by Git.

This project folder is the Eco Center repository.
