const { randomUUID: uuidv4 } = require("crypto");
const { users } = require("../seed");

// GET /api/users
const getAll = (req, res) => {
  const { role, search, page = 1, limit = 10 } = req.query;
  let result = [...users];

  if (role) result = result.filter((u) => u.role === role);
  if (search) result = result.filter((u) => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));

  const start = (page - 1) * limit;
  const paginated = result.slice(start, start * 1 + limit * 1);

  res.json({
    success: true,
    total: result.length,
    page: Number(page),
    limit: Number(limit),
    data: paginated,
  });
};

// GET /api/users/:id
const getOne = (req, res) => {
  const user = users.find((u) => u.id === req.params.id);
  if (!user) return res.status(404).json({ success: false, message: "User not found" });
  res.json({ success: true, data: user });
};

// POST /api/users
const create = (req, res) => {
  const { name, email, role = "user" } = req.body;

  if (!name || !email) return res.status(400).json({ success: false, message: "name and email are required" });
  if (users.find((u) => u.email === email)) return res.status(409).json({ success: false, message: "Email already exists" });

  const newUser = { id: uuidv4(), name, email, role, createdAt: new Date().toISOString() };
  users.push(newUser);
  res.status(201).json({ success: true, data: newUser });
};

// PUT /api/users/:id
const update = (req, res) => {
  const index = users.findIndex((u) => u.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, message: "User not found" });

  const { name, email, role } = req.body;
  if (email && email !== users[index].email && users.find((u) => u.email === email)) {
    return res.status(409).json({ success: false, message: "Email already exists" });
  }

  users[index] = { ...users[index], ...(name && { name }), ...(email && { email }), ...(role && { role }), updatedAt: new Date().toISOString() };
  res.json({ success: true, data: users[index] });
};

// DELETE /api/users/:id
const remove = (req, res) => {
  const index = users.findIndex((u) => u.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, message: "User not found" });

  const deleted = users.splice(index, 1)[0];
  res.json({ success: true, message: "User deleted", data: deleted });
};

module.exports = { getAll, getOne, create, update, remove };
