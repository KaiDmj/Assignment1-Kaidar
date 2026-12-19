const crypto = require("crypto");
const storage = require("./storage");
const { validateMovie } = require("./validate");
const { HttpError, sendJson, sendNoContent, parseBody } = require("./utils");

const STUDENT = {
  fullName: "YOUR FULL NAME",
  group: "YOUR GROUP",
  variant: 2,
};

function throwIfInvalid(errors) {
  if (errors.length > 0) {
    throw new HttpError(400, "Validation failed", errors);
  }
}

function info(req, res) {
  sendJson(res, 200, {
    data: {
      ...STUDENT,
      resource: "movies",
      endpoints: [
        "GET /",
        "GET /api/movies",
        "GET /api/movies?genre=<value>",
        "GET /api/movies/:id",
        "POST /api/movies",
        "PUT /api/movies/:id",
        "PATCH /api/movies/:id",
        "DELETE /api/movies/:id",
      ],
    },
  });
}

async function list(req, res, { url }) {
  let movies = await storage.readAll();

  const genre = url.searchParams.get("genre");
  if (genre !== null) {
    movies = movies.filter(
      (movie) => movie.genre.toLowerCase() === genre.toLowerCase()
    );
  }

  sendJson(res, 200, { count: movies.length, data: movies });
}

async function getOne(req, res, { id }) {
  const movies = await storage.readAll();
  const movie = movies.find((item) => item.id === id);

  if (!movie) {
    throw new HttpError(404, "Movie not found");
  }

  sendJson(res, 200, { data: movie });
}

async function create(req, res) {
  const body = await parseBody(req);
  const { errors, data } = validateMovie(body);
  throwIfInvalid(errors);

  const now = new Date().toISOString();
  const movie = {
    id: crypto.randomUUID(),
    ...data,
    createdAt: now,
    updatedAt: now,
  };

  const movies = await storage.readAll();
  movies.push(movie);
  await storage.writeAll(movies);

  sendJson(res, 201, { data: movie }, { Location: `/api/movies/${movie.id}` });
}

async function replace(req, res, { id }) {
  const movies = await storage.readAll();
  const index = movies.findIndex((item) => item.id === id);
  if (index === -1) {
    throw new HttpError(404, "Movie not found");
  }

  const body = await parseBody(req);
  const { errors, data } = validateMovie(body);
  throwIfInvalid(errors);

  const old = movies[index];
  movies[index] = {
    id: old.id,
    ...data,
    createdAt: old.createdAt,
    updatedAt: new Date().toISOString(),
  };
  await storage.writeAll(movies);

  sendJson(res, 200, { data: movies[index] });
}

async function update(req, res, { id }) {
  const movies = await storage.readAll();
  const index = movies.findIndex((item) => item.id === id);
  if (index === -1) {
    throw new HttpError(404, "Movie not found");
  }

  const body = await parseBody(req);
  const { errors, data } = validateMovie(body, { partial: true });
  throwIfInvalid(errors);

  movies[index] = {
    ...movies[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  await storage.writeAll(movies);

  sendJson(res, 200, { data: movies[index] });
}

async function remove(req, res, { id }) {
  const movies = await storage.readAll();
  const index = movies.findIndex((item) => item.id === id);
  if (index === -1) {
    throw new HttpError(404, "Movie not found");
  }

  movies.splice(index, 1);
  await storage.writeAll(movies);

  sendNoContent(res);
}

module.exports = { info, list, getOne, create, replace, update, remove };
