# Notes API Contract

## Resource: Notes

A Note represents a text note created by a user.

### Note Structure

```json
{
  "id": 1,
  "title": "Learning Node.js",
  "content": "Understanding HTTP APIs",
  "createdAt": "2026-12-22T10:00:00.000Z",
  "updatedAt": "2026-12-22T10:00:00.000Z"
}
```

## Endpoints

### 1. Get All Notes

- Method: GET
- Path: `/notes`
- Success Status: `200 OK`
- Response: Array of notes.

### 2. Get Note By ID

- Method: GET
- Path: `/notes/:id`
- Success Status: `200 OK`
- Error Status: `404 Not Found`

### 3. Create Note

- Method: POST
- Path: `/notes`
- Request Body:

```json
{
  "title": "Learning Node.js",
  "content": "Understanding HTTP APIs"
}
```

- Validation:
  - `title` is required and must not be empty.
  - `content` is required and must not be empty.
- Success Status: `201 Created`
- Validation Error: `400 Bad Request`

### 4. Update Note

- Method: PATCH
- Path: `/notes/:id`
- Request Body: One or both of `title` and `content`.
- Validation:
  - At least one field must be provided.
  - `title` and `content` must not be empty when provided.
- Success Status: `200 OK`
- Error Status: `400 Bad Request` or `404 Not Found`

### 5. Delete Note

- Method: DELETE
- Path: `/notes/:id`
- Success Status: `200 OK`
- Response:

```json
{
  "message": "Note deleted successfully"
}
```

- Error Status: `404 Not Found`

## General API Rules

- All request and response bodies use JSON.
- Resource IDs are numeric.
- Invalid JSON returns `400 Bad Request`.
- Unknown routes return `404 Not Found`.
- Unsupported methods return `405 Method Not Allowed`.
- Errors use a JSON response format.
