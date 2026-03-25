const express = require("express");
const cors = require("cors");
const userRoutes = require("./routes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

app.get("/", (req, res) => {
  res.json({
    message: "User Management API",
    version: "1.0.0",
    endpoints: {
      "GET    /users": "List users (?search= and ?sort=name&order=asc)",
      "GET    /users/:id": "Get user by ID",
      "POST   /users": "Create a user",
      "PUT    /users/:id": "Update a user",
      "DELETE /users/:id": "Delete a user",
    },
  });
});

app.use("/users", userRoutes);

app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.url} not found` });
});

app.use((err, req, res, _next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

module.exports = app;
