module.exports = (err, _req, res, _next) => {
  console.error(err);
  if (err.code === 11000) {
    return res.status(409).json({ success: false, message: "An account with this email already exists" });
  }
  if (err.name === "ValidationError") {
    const message = Object.values(err.errors).map(item => item.message).join(", ");
    return res.status(400).json({ success: false, message });
  }
  if (err.name === "CastError") {
    return res.status(400).json({ success: false, message: "Invalid resource ID" });
  }
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal server error"
  });
};
