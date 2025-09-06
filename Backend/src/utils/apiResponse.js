
export function notFoundHandler(req, res, next) {
  res.status(404).json({ error: "Not Found" });
}

export function apiErrorHandler(err, req, res, next) {
  console.error(err && err.stack ? err.stack : err);

  
  if (err && err.name === "MongoServerError" && err.code === 11000) {
    return res.status(409).json({ error: "Duplicate key error", details: err.keyValue });
  }

  
  if (err && err.name === "ValidationError") {
    const messages = Object.keys(err.errors || {}).map(k => err.errors[k].message);
    return res.status(400).json({ error: "Validation error", details: messages });
  }

  
  res.status(500).json({ error: "Internal server error" });
}
