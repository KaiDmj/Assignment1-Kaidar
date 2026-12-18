const http = require("http");
const { sendJson } = require("./utils");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const startedAt = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - startedAt;
    console.log(
      `[${new Date().toISOString()}] ${req.method} ${req.url} ${
        res.statusCode
      } - ${duration}ms`
    );
  });

  sendJson(res, 404, { error: { status: 404, message: "Route not found" } });
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
