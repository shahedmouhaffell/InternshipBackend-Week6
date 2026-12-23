# InternshipBackend-Week6

## Overview

This project contains practical Node.js exercises using built-in modules, without external frameworks.

## Exercises

1. **Raw HTTP Server:** Created HTTP endpoints using `node:http` (`GET /health`, `GET /time`).
2. **Request Body:** Read and parsed JSON request bodies and implemented `POST /echo`.
3. **Router:** Implemented routes for listing, retrieving, and creating items.
4. **Validation:** Validated item data and returned field-level validation errors.
5. **Query Parameters:** Implemented pagination and sorting.
6. **File Storage:** Used `node:fs/promises` to read and write JSON files.
7. **Graceful Shutdown:** Handled `SIGINT` and `SIGTERM` to close the server.
8. **Notes API:** Designed an API contract and implemented CRUD operations for notes.

## Requirements

- Node.js
- npm

## Running the Exercises

Run these commands from the project root:

```bash
node 01-raw-http-server/server.js
node 02-request-body/server.js
node 03-router/server.js
node 07-graceful-shutdown/server.js
node 08-notes-api/server.js
```

Each server should be run separately.

## Testing

The API endpoints were tested using `curl.exe`.

Example:

```bash
curl.exe http://127.0.0.1:3000/health
curl.exe http://127.0.0.1:3002/items
curl.exe http://127.0.0.1:3004/notes
```

## Notes API Contract

The Notes API contract is available in:

`08-notes-api/notes-api-contract.md`
