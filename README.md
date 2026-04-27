# Transaction App

![Uploading peek_25.gif…]()


A TypeScript monorepo with a React frontend and an Express backend for submitting and viewing monetary transactions.

## Stack

- React, Vite, and TypeScript for the web application.
- Node.js, Express, and TypeScript for the API.
- npm workspaces for monorepo management.
- Vitest for frontend and backend tests.
- An in-memory transaction store for the API.

## Project Structure

```text
apps/
  api/      Express API
  web/      React frontend
packages/
  shared/   Shared transaction types and validation
docs/
  architecture-decisions.md
```

## Prerequisites

- Node.js 20 or newer.
- npm 10 or newer.

## Install

```bash
npm install
```

## Run the Application

Start the API and frontend together:

```bash
npm run dev
```

The API runs at `http://localhost:3000`.

The web app runs at `http://localhost:5173`.

## Run Tests

Run all tests:

```bash
npm test
```

Run tests for one app:

```bash
npm run test -w @transaction-app/api
npm run test -w @transaction-app/web
```

## Type Check

```bash
npm run typecheck
```

## Build

```bash
npm run build
```

## API Endpoints

### `POST /transactions`

Creates a transaction.

```json
{
  "amount": 125.5,
  "description": "Client invoice"
}
```

### `GET /transactions`

Returns all submitted transactions from the in-memory store.

```json
[
  {
    "id": "7bf35f74-bfac-4b3f-a625-71f19ef54892",
    "amount": 125.5,
    "description": "Client invoice",
    "createdAt": "2026-04-27T12:00:00.000Z"
  }
]
```

## Configuration

The frontend reads `VITE_API_BASE_URL` when provided. If omitted, it uses `http://localhost:3000`.
