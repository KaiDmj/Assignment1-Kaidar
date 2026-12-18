const handlers = require("./handlers");

const routes = [{ path: "/", methods: { GET: handlers.info } }];

function findRoute(method, pathname) {
  const route = routes.find((item) => item.path === pathname);
  if (!route) return null;

  const handler = route.methods[method];
  if (!handler) return { allowed: Object.keys(route.methods) };

  return { handler };
}

module.exports = { findRoute };
