# Maintenance Notes

This file captures senior-level observations and suggested next steps.

## Current Status

Eco Center is a working local prototype. The current demo is a static multipage frontend with mock product data. A small FastAPI backend and SQL Server connection remain in the repo for optional future API/database work.

The project is not production-ready yet. That is expected for a junior/student project, but the foundation is now easier to understand and improve.

## Good Things Already Present

- Clear project idea: local recycling and sustainable marketplace.
- Simple stack that is easy to run locally.
- Product model already exists in the backend.
- Frontend has core user-facing sections: products, map, registration, cart summary, and payment.
- Backend and frontend are now separated into dedicated folders.
- The frontend demo can be shown without starting Docker, SQL Server, or FastAPI.

## Main Technical Risks

- No automated tests.
- No database migrations for the optional backend.
- No real authentication or password handling.
- Registration is frontend-only.
- Cart and checkout are frontend-only.
- The frontend currently uses mock product data in `frontend/main.ts`.
- Some backend imports depend on running from inside the `backend/` folder.
- `main.js` is generated from `main.ts`, so developers must remember to run `npx tsc`.

## Recommended Next Steps

1. Add a `README` badge or short status note saying this is a prototype.
2. Add Alembic for database migrations.
3. Move seed data to `backend/seed.py`.
4. Add Pydantic schemas for all API responses.
5. Add API routes for user registration and purchases.
6. Hash passwords before storing users.
7. Move frontend API URL to a small config constant or environment-driven build step.
8. Add basic backend tests with `pytest`.
9. Add a small frontend smoke test with Playwright.
10. Decide whether compiled `frontend/main.js` should stay committed or be treated as build output.

## Suggested Future Folder Layout

The current organization is good enough for this prototype:

```text
backend/
frontend/
docs/
```

If the project grows, consider:

```text
backend/
  app/
    api/
    db/
    models/
    schemas/
    services/
  tests/
frontend/
  src/
  public/
docs/
```

That larger structure is not necessary yet, but it would help once there are more routes and tests.

## Code Review Notes

- Keep changes small and easy to review.
- Prefer one feature per commit.
- Document setup changes immediately when they happen.
- Avoid committing local runtime files such as `.venv/`, logs, caches, and generated Python bytecode.
- Avoid mixing formatting-only changes with behavior changes.
