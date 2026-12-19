# Assignment 1 - Server-Side Programming Fundamentals with Node.js

A small JSON REST API for **movies**, built with pure Node.js (no Express, no other frameworks). Data is stored in a JSON file.

## Student

|                  |                            |
| ---------------- | -------------------------- |
| Full name        | Demezhan Kaidar            |
| Group            | SE-2533                    |
| Last digit of ID | 2                          |
| Variant          | 2 - Movies (`/api/movies`) |

## Requirements

- Node.js LTS, version 22 or newer
- npm

## Install and run

```bash
npm install     # nothing to download, the project has no dependencies
npm start       # starts the server on http://localhost:3000
npm run dev     # starts the server with auto-restart (node --watch)
```

The server listens on `process.env.PORT`, or on port `3000` if it is not set:

```bash
PORT=4000 npm start
```

## Movie fields

| Field    | Type    | Rules                    |
| -------- | ------- | ------------------------ |
| `title`  | string  | required, non-empty      |
| `genre`  | string  | required, non-empty      |
| `year`   | integer | 1888 to the current year |
| `rating` | number  | 0 to 10                  |

The server also sets `id` (UUID), `createdAt` and `updatedAt`. Values for these fields sent by the client are ignored. Unknown fields are ignored and not saved.

## Endpoints

| Method | Path              | Description                                       | Success          | Errors   |
| ------ | ----------------- | ------------------------------------------------- | ---------------- | -------- |
| GET    | `/`               | API info                                          | 200              | -        |
| GET    | `/api/movies`     | List all movies, optional filter `?genre=<value>` | 200              | -        |
| GET    | `/api/movies/:id` | Get one movie                                     | 200              | 404      |
| POST   | `/api/movies`     | Create a movie                                    | 201 + `Location` | 400      |
| PUT    | `/api/movies/:id` | Replace a movie                                   | 200              | 400, 404 |
| PATCH  | `/api/movies/:id` | Update only the fields sent                       | 200              | 400, 404 |
| DELETE | `/api/movies/:id` | Delete a movie                                    | 204              | 404      |

An unknown path returns 404. A known path with an unsupported method returns 405 with an `Allow` header. An unexpected error returns 500 with a generic message.

### curl examples

Replace `<id>` with the `id` of an existing movie.

```bash
# GET /
curl http://localhost:3000/

# GET /api/movies (filter by genre, case-insensitive)
curl "http://localhost:3000/api/movies?genre=drama"

# GET /api/movies/:id
curl http://localhost:3000/api/movies/<id>

# POST /api/movies
curl -i -X POST http://localhost:3000/api/movies \
  -H "Content-Type: application/json" \
  -d '{"title":"Interstellar","genre":"Sci-Fi","year":2014,"rating":8.7}'

# PUT /api/movies/:id
curl -X PUT http://localhost:3000/api/movies/<id> \
  -H "Content-Type: application/json" \
  -d '{"title":"Interstellar","genre":"Sci-Fi","year":2014,"rating":9}'

# PATCH /api/movies/:id
curl -X PATCH http://localhost:3000/api/movies/<id> \
  -H "Content-Type: application/json" \
  -d '{"rating":8.9}'

# DELETE /api/movies/:id
curl -i -X DELETE http://localhost:3000/api/movies/<id>
```

### Response format

```json
{ "data": { "id": "...", "title": "Inception" } }
```

```json
{ "count": 2, "data": [] }
```

```json
{
  "error": {
    "status": 400,
    "message": "Validation failed",
    "details": ["title is required"]
  }
}
```

The `details` array appears only for validation errors.

## Project structure

```
src/
  server.js     creates the server, logger, top-level error handling
  router.js     matches method + path to a handler
  handlers.js   one function per endpoint
  storage.js    readAll() / writeAll() with fs/promises
  validate.js   validation rules for movies
  utils.js      sendJson(), parseBody(), HttpError
data/
  movies.json   sample records
postman/
  assignment1.postman_collection.json
```

## Testing

Import `postman/assignment1.postman_collection.json` into Postman (Collection v2.1) and run it with the server started. The collection has 7 endpoint requests and 4 error cases: invalid JSON, validation error, record not found (404) and unsupported method (405).

## AI usage statement

I used Claude (Anthropic) for the following:

- checking my code against the assignment requirements;
- generating the Postman collection;
- writing this README.

I reviewed and tested all of it myself and can explain every part of the code.
