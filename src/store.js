const { v4: uuidv4 } = require("uuid");

let users = [
  {
    id: uuidv4(),
    name: "Alice Johnson",
    email: "alice@example.com",
    role: "admin",
    createdAt: new Date("2024-01-10").toISOString(),
    updatedAt: new Date("2024-01-10").toISOString(),
  },
  {
    id: uuidv4(),
    name: "Bob Smith",
    email: "bob@example.com",
    role: "user",
    createdAt: new Date("2024-02-15").toISOString(),
    updatedAt: new Date("2024-02-15").toISOString(),
  },
  {
    id: uuidv4(),
    name: "Carol White",
    email: "carol@example.com",
    role: "editor",
    createdAt: new Date("2024-03-20").toISOString(),
    updatedAt: new Date("2024-03-20").toISOString(),
  },
];

const store = {
  getAll() {
    return users;
  },
  getById(id) {
    return users.find((u) => u.id === id) || null;
  },
  getByEmail(email) {
    return users.find((u) => u.email === email) || null;
  },
  create(data) {
    const now = new Date().toISOString();
    const user = {
      id: uuidv4(),
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      role: data.role || "user",
      createdAt: now,
      updatedAt: now,
    };
    users.push(user);
    return user;
  },
  update(id, data) {
    const index = users.findIndex((u) => u.id === id);
    if (index === -1) return null;
    users[index] = {
      ...users[index],
      ...(data.name !== undefined && { name: data.name.trim() }),
      ...(data.email !== undefined && {
        email: data.email.trim().toLowerCase(),
      }),
      ...(data.role !== undefined && { role: data.role }),
      updatedAt: new Date().toISOString(),
    };
    return users[index];
  },
  delete(id) {
    const index = users.findIndex((u) => u.id === id);
    if (index === -1) return false;
    users.splice(index, 1);
    return true;
  },
};

module.exports = store;
