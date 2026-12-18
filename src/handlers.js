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

module.exports = { info };
