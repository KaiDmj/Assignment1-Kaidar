const storage = require("./storage");
const { sendJson } = require("./utils");

const STUDENT = {
  fullName: "Kaidar Demezhan",
  group: "SE-2533",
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

module.exports = { info, list, getOne };
