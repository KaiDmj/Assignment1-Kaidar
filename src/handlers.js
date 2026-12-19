const crypto = require("crypto");
const storage = require("./storage");
const { validateMovie } = require("./validate");
const { HttpError, sendJson, parseBody } = require("./utils");

const STUDENT = {
  fullName: "YOUR FULL NAME",
  group: "YOUR GROUP",
  variant: 2,
};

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
    return sendJson(res, 404, {
      error: { status: 404, message: "Movie not found" },
    });
  }

  sendJson(res, 200, { data: movie });
}

async function create(req, res) {
  const body = await parseBody(req);
  const { errors, data } = validateMovie(body);

  if (errors.length > 0) {
    throw new HttpError(400, "Validation failed", errors);
  }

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

module.exports = { info, list, getOne, create };
