const fs = require("fs/promises");
const path = require("path");

const DATA_FILE = path.join(__dirname, "..", "data", "movies.json");

async function readAll() {
  try {
    const text = await fs.readFile(DATA_FILE, "utf8");
    return JSON.parse(text);
  } catch (err) {
    if (err.code === "ENOENT") {
      await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
      await fs.writeFile(DATA_FILE, "[]");
      return [];
    }
    throw err;
  }
}

async function writeAll(records) {
  await fs.writeFile(DATA_FILE, JSON.stringify(records, null, 2));
}

module.exports = { readAll, writeAll };
