# Architecture Decisions

## Monorepo Layout

The project uses npm workspaces with `apps/*` and `packages/*`. This keeps installation and scripts simple while still separating deployable applications from reusable code.

- `apps/web` owns the React user interface.
- `apps/api` owns the Express API.
- `packages/shared` owns transaction contracts and validation that must remain consistent between client and server.

This structure avoids duplicating validation rules and gives the project a clean path to add more applications or shared packages later.

## TypeScript Across the Stack

Both applications and the shared package use strict TypeScript. The shared package exports the transaction request, response, and validation error shapes so the API contract is explicit at compile time.

## API Boundary

The backend exposes a small HTTP contract:

- `POST /transactions` validates and stores a transaction.
- `GET /transactions` returns the current transaction list.
- `GET /health` supports a quick runtime check.

The Express app is created in `createApp()` and the network listener is isolated in `server.ts`. Tests can import the app directly without opening a port.

## Persistence

Transactions are stored in an in-memory array because the challenge does not require a database. The store module owns all mutation and returns copies for reads, which keeps route handlers focused on HTTP concerns.

The tradeoff is intentional: data resets whenever the API process restarts. If persistence became a product requirement, the store module is the natural place to introduce a repository backed by a database.

## Validation

Validation lives in `packages/shared` and is used by both the frontend and backend:

- The frontend gives immediate feedback before sending invalid data.
- The backend remains the source of truth and rejects invalid requests.

This avoids trusting the browser while still improving the user experience.

## Frontend Design

The React app keeps state local because the workflow is small: load transactions, submit a transaction, and render the updated list. A dedicated API module isolates fetch details from UI state.

The UI uses accessible labels, status messaging, responsive layout, and simple component styling inspired by shadcn conventions without adding a design-system dependency for a small challenge scope.

## Testing Strategy

Each app has at least one focused test:

- The API test covers creating and retrieving transactions through the HTTP layer.
- The web test covers the user flow of entering transaction details, submitting the form, and seeing the submitted transaction displayed.

These tests cover the primary behavior without overfitting to implementation details.
