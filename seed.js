const { randomUUID: uuidv4 } = require("crypto");

const users = [
  { id: uuidv4(), name: "Alice Johnson", email: "alice@example.com", role: "admin", createdAt: new Date("2024-01-10").toISOString() },
  { id: uuidv4(), name: "Bob Smith", email: "bob@example.com", role: "user", createdAt: new Date("2024-02-15").toISOString() },
  { id: uuidv4(), name: "Carol White", email: "carol@example.com", role: "user", createdAt: new Date("2024-03-20").toISOString() },
  { id: uuidv4(), name: "David Lee", email: "david@example.com", role: "moderator", createdAt: new Date("2024-04-05").toISOString() },
  { id: uuidv4(), name: "Eva Martinez", email: "eva@example.com", role: "user", createdAt: new Date("2024-05-12").toISOString() },
];

const products = [
  { id: uuidv4(), name: "Wireless Headphones", category: "Electronics", price: 79.99, stock: 150, rating: 4.5, createdAt: new Date("2024-01-01").toISOString() },
  { id: uuidv4(), name: "Running Shoes", category: "Sports", price: 129.99, stock: 80, rating: 4.7, createdAt: new Date("2024-01-15").toISOString() },
  { id: uuidv4(), name: "Coffee Maker", category: "Kitchen", price: 49.99, stock: 200, rating: 4.2, createdAt: new Date("2024-02-01").toISOString() },
  { id: uuidv4(), name: "Yoga Mat", category: "Sports", price: 29.99, stock: 300, rating: 4.6, createdAt: new Date("2024-02-20").toISOString() },
  { id: uuidv4(), name: "Desk Lamp", category: "Home", price: 35.99, stock: 120, rating: 4.3, createdAt: new Date("2024-03-10").toISOString() },
  { id: uuidv4(), name: "Mechanical Keyboard", category: "Electronics", price: 99.99, stock: 60, rating: 4.8, createdAt: new Date("2024-03-25").toISOString() },
];

module.exports = { users, products };
