const MIN_YEAR = 1888;
const MIN_RATING = 0;
const MAX_RATING = 10;

function validateMovie(body, { partial = false } = {}) {
  const errors = [];
  const data = {};
  const { title, genre, year, rating } = body;
  const maxYear = new Date().getFullYear();

  if (title === undefined) {
    if (!partial) errors.push("title is required");
  } else if (typeof title !== "string" || title.trim() === "") {
    errors.push("title must be a non-empty string");
  } else {
    data.title = title.trim();
  }

  if (genre === undefined) {
    if (!partial) errors.push("genre is required");
  } else if (typeof genre !== "string" || genre.trim() === "") {
    errors.push("genre must be a non-empty string");
  } else {
    data.genre = genre.trim();
  }

  if (year !== undefined) {
    if (!Number.isInteger(year)) {
      errors.push("year must be an integer");
    } else if (year < MIN_YEAR || year > maxYear) {
      errors.push(`year must be between ${MIN_YEAR} and ${maxYear}`);
    } else {
      data.year = year;
    }
  }

  if (rating !== undefined) {
    if (typeof rating !== "number" || !Number.isFinite(rating)) {
      errors.push("rating must be a number");
    } else if (rating < MIN_RATING || rating > MAX_RATING) {
      errors.push(`rating must be between ${MIN_RATING} and ${MAX_RATING}`);
    } else {
      data.rating = rating;
    }
  }

  if (partial && errors.length === 0 && Object.keys(data).length === 0) {
    errors.push(
      "at least one of these fields is required: title, genre, year, rating"
    );
  }

  return { errors, data };
}

module.exports = { validateMovie };
