const handlers = require("./handlers");

const routes = [
  { pattern: /^\/$/, methods: { GET: handlers.info } },
  {
    pattern: /^\/api\/movies$/,
    methods: { GET: handlers.list, POST: handlers.create },
  },
  {
    pattern: /^\/api\/movies\/([^/]+)$/,
    methods: {
      GET: handlers.getOne,
      PUT: handlers.replace,
      PATCH: handlers.update,
      DELETE: handlers.remove,
    },
  },
];

function findRoute(method, pathname) {
  for (const route of routes) {
    const match = pathname.match(route.pattern);
    if (!match) continue;

    const handler = route.methods[method];
    if (!handler) return { allowed: Object.keys(route.methods) };

    return { handler, id: match[1] };
  }
  return null;
}

module.exports = { findRoute };
