const http = require("http");
const { HttpError, sendJson } = require("./utils");
const { findRoute } = require("./router");

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
  const startedAt = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - startedAt;
    console.log(
      `[${new Date().toISOString()}] ${req.method} ${req.url} ${
        res.statusCode
      } - ${duration}ms`
    );
  });

  try {
    const url = new URL(`http://localhost${req.url}`);
    const route = findRoute(req.method, url.pathname);

    if (!route) {
      return sendJson(res, 404, {
        error: { status: 404, message: "Route not found" },
      });
    }

    if (route.allowed) {
      return sendJson(
        res,
        405,
        { error: { status: 405, message: "Method not allowed" } },
        { Allow: route.allowed.join(", ") }
      );
    }

    await route.handler(req, res, { id: route.id, url });
  } catch (err) {
    if (res.headersSent) {
      return res.end();
    }
    if (err instanceof HttpError) {
      const error = { status: err.status, message: err.message };
      if (err.details) error.details = err.details;
      return sendJson(res, err.status, { error });
    }
    console.error(err);
    sendJson(res, 500, {
      error: { status: 500, message: "Internal server error" },
    });
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
