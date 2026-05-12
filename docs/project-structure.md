# Project Structure

This document explains what each folder and file is for.

## Root Folder

```text
EcoCenter/
  backend/
  frontend/
  docs/
  package.json
  package-lock.json
  requirements.txt
  tsconfig.json
  .gitignore
  README.md
```

## `backend/`

The Python FastAPI application.

| File | Purpose |
| --- | --- |
| `backend/main.py` | Main FastAPI app. Defines CORS, creates database tables, exposes `/` and `/api/products`, and seeds initial products if the table is empty. |
| `backend/database.py` | SQLAlchemy database connection setup. Reads `DATABASE_URL` from the environment or falls back to the local Docker SQL Server connection. |
| `backend/models.py` | SQLAlchemy ORM models for users, products, purchases, and payment methods. |
| `backend/schemas.py` | Pydantic schema definitions. This file exists from the original project and is ready to be expanded as API contracts become more formal. |
| `backend/app.py` | Compatibility wrapper that imports the active FastAPI app from `backend/main.py`. |
| `backend/__init__.py` | Marks the folder as a Python package. |

Generated `__pycache__/` folders should not be committed.

## `frontend/`

The browser app.

| File | Purpose |
| --- | --- |
| `frontend/index.html` | Main HTML document. Defines navigation, product section, map, registration form, payment UI, modal, and script/style references. |
| `frontend/style.css` | All visual styling for the page. |
| `frontend/main.ts` | TypeScript source for product loading, filtering, cart behavior, registration form handling, and modal behavior. Edit this file when changing frontend logic. |
| `frontend/main.js` | Compiled JavaScript served by the browser. Generated from `main.ts` by `npx tsc`. |

## `docs/`

Project documentation.

| File | Purpose |
| --- | --- |
| `docs/project-structure.md` | Explains folders and files. |
| `docs/prerequisites.md` | Beginner setup guide for installing Python, Node.js, Docker Desktop, PyCharm, and Git. |
| `docs/key-terms.md` | Glossary of project terms such as API, localhost, port, framework, Docker, and CORS. |
| `docs/setup-and-running.md` | Full setup and local run instructions. |
| `docs/backend.md` | Backend architecture and API details. |
| `docs/frontend.md` | Frontend architecture and behavior. |
| `docs/database.md` | Database setup and schema overview. |
| `docs/maintenance-notes.md` | Known limitations and suggested next steps. |

## Root Config Files

| File | Purpose |
| --- | --- |
| `package.json` | Node project metadata and frontend dev dependency declaration. Currently only TypeScript is required. |
| `package-lock.json` | Locked npm dependency versions. |
| `requirements.txt` | Python backend dependencies. |
| `tsconfig.json` | TypeScript compiler configuration. Compiles files under `frontend/**/*.ts`. |
| `.gitignore` | Ignores local environments, caches, logs, Node dependencies, and editor files. |
| `README.md` | Main project entry point and documentation index. |

## Runtime / Local-Only Files

These are created while running or developing and should not be committed:

- `.venv/`
- `node_modules/`
- `*.log`
- `__pycache__/`
- `.env`
- editor-specific local files
