const { randomUUID: uuidv4 } = require("crypto");
const { products } = require("../seed");

// GET /api/products
const getAll = (req, res) => {
  const { category, minPrice, maxPrice, search, sortBy = "createdAt", order = "desc", page = 1, limit = 10 } = req.query;
  let result = [...products];

  if (category) result = result.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  if (minPrice) result = result.filter((p) => p.price >= Number(minPrice));
  if (maxPrice) result = result.filter((p) => p.price <= Number(maxPrice));
  if (search) result = result.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  result.sort((a, b) => {
    if (order === "asc") return a[sortBy] > b[sortBy] ? 1 : -1;
    return a[sortBy] < b[sortBy] ? 1 : -1;
  });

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

// GET /api/products/:id
const getOne = (req, res) => {
  const product = products.find((p) => p.id === req.params.id);
  if (!product) return res.status(404).json({ success: false, message: "Product not found" });
  res.json({ success: true, data: product });
};

// POST /api/products
const create = (req, res) => {
  const { name, category, price, stock, rating } = req.body;

  if (!name || !category || price === undefined) {
    return res.status(400).json({ success: false, message: "name, category, and price are required" });
  }
  if (isNaN(price) || price < 0) return res.status(400).json({ success: false, message: "price must be a positive number" });

  const newProduct = {
    id: uuidv4(),
    name,
    category,
    price: Number(price),
    stock: Number(stock) || 0,
    rating: Number(rating) || 0,
    createdAt: new Date().toISOString(),
  };
  products.push(newProduct);
  res.status(201).json({ success: true, data: newProduct });
};

// PUT /api/products/:id
const update = (req, res) => {
  const index = products.findIndex((p) => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, message: "Product not found" });

  const { name, category, price, stock, rating } = req.body;
  if (price !== undefined && (isNaN(price) || price < 0)) {
    return res.status(400).json({ success: false, message: "price must be a positive number" });
  }

  products[index] = {
    ...products[index],
    ...(name && { name }),
    ...(category && { category }),
    ...(price !== undefined && { price: Number(price) }),
    ...(stock !== undefined && { stock: Number(stock) }),
    ...(rating !== undefined && { rating: Number(rating) }),
    updatedAt: new Date().toISOString(),
  };
  res.json({ success: true, data: products[index] });
};

// DELETE /api/products/:id
const remove = (req, res) => {
  const index = products.findIndex((p) => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, message: "Product not found" });

  const deleted = products.splice(index, 1)[0];
  res.json({ success: true, message: "Product deleted", data: deleted });
};

module.exports = { getAll, getOne, create, update, remove };
