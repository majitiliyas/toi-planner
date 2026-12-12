export function notFound(req, res) {
  res.status(404).render("pages/error", { title: "Not found", status: 404 });
}

// Central error handler: every controller sends its errors here with next(error).
// Express knows it is an error handler because it has 4 parameters.
export function errorHandler(error, req, res, next) {
  // A broken id in the URL (for example /tois/abc) gives a CastError.
  // For the user it is just a page that does not exist, so we show 404 instead of 500.
  if (error.name === "CastError") {
    return notFound(req, res);
  }

  console.log("Server error:", error.message);
  res.status(500).render("pages/error", { title: "Server error", status: 500 });
}
