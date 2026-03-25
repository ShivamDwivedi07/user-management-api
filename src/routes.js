const express = require("express");
const router = express.Router();
const store = require("./store");
const { validateCreateUser, validateUpdateUser } = require("./validators");

// GET /users
router.get("/", (req, res) => {
  let users = store.getAll();
  const { search, sort, order = "asc" } = req.query;

  if (search) {
    const q = search.toLowerCase();
    users = users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q),
    );
  }

  const SORTABLE = ["name", "email", "role", "createdAt", "updatedAt"];
  if (sort) {
    if (!SORTABLE.includes(sort))
      return res.status(400).json({
        error: `Invalid sort field. Must be one of: ${SORTABLE.join(", ")}`,
      });
    const dir = order.toLowerCase() === "desc" ? -1 : 1;
    users = [...users].sort((a, b) => a[sort].localeCompare(b[sort]) * dir);
  }

  res.json({ total: users.length, users });
});

// GET /users/:id
router.get("/:id", (req, res) => {
  const user = store.getById(req.params.id);
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(user);
});

// POST /users
router.post("/", (req, res) => {
  const errors = validateCreateUser(req.body);
  if (errors.length > 0)
    return res
      .status(400)
      .json({ error: "Validation failed", details: errors });
  if (store.getByEmail(req.body.email))
    return res
      .status(409)
      .json({ error: "A user with this email already exists" });
  const user = store.create(req.body);
  res.status(201).json(user);
});

// PUT /users/:id
router.put("/:id", (req, res) => {
  if (!store.getById(req.params.id))
    return res.status(404).json({ error: "User not found" });
  const errors = validateUpdateUser(req.body);
  if (errors.length > 0)
    return res
      .status(400)
      .json({ error: "Validation failed", details: errors });
  if (req.body.email) {
    const emailOwner = store.getByEmail(req.body.email);
    if (emailOwner && emailOwner.id !== req.params.id)
      return res
        .status(409)
        .json({ error: "A user with this email already exists" });
  }
  res.json(store.update(req.params.id, req.body));
});

// DELETE /users/:id
router.delete("/:id", (req, res) => {
  if (!store.delete(req.params.id))
    return res.status(404).json({ error: "User not found" });
  res.json({ message: "User deleted successfully" });
});

module.exports = router;
