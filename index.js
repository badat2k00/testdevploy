const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const usersRouter = require("./routes/users");
const productsRouter = require("./routes/products");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ──────────────────────────────────────────
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

// ── Health check ────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🚀 Fake CRUD API is running",
    version: "1.0.0",
    endpoints: {
      users: "/api/users",
      products: "/api/products",
      health: "/health",
    },
  });
});

app.get("/health", (req, res) => {
  res.json({ success: true, status: "OK", uptime: process.uptime(), timestamp: new Date().toISOString() });
});

// ── Routes ──────────────────────────────────────────────
app.use("/api/users", usersRouter);
app.use("/api/products", productsRouter);

// ── Error handlers ──────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`\n✅  Server running on http://localhost:${PORT}`);
  console.log(`📋  Users API:    http://localhost:${PORT}/api/users`);
  console.log(`📦  Products API: http://localhost:${PORT}/api/products\n`);
});

module.exports = app;
