const express = require("express");
const { readDB } = require("../utils/db");

const router = express.Router();

router.get("/allorders", (req, res) => {
  const db = readDB();
  let count = 0;

  db.orders.forEach(() => count++);

  res.status(200).json({ count, orders: db.orders });
});

router.get("/cancelled-orders", (req, res) => {
  const db = readDB();
  const cancelledOrders = db.orders.filter(o => o.status === "cancelled");

  res.status(200).json({
    count: cancelledOrders.length,
    orders: cancelledOrders
  });
});

router.get("/shipped", (req, res) => {
  const db = readDB();
  const shippedOrders = db.orders.filter(o => o.status === "shipped");

  res.status(200).json({
    count: shippedOrders.length,
    orders: shippedOrders
  });
});

router.get("/total-revenue/:productId", (req, res) => {
  const db = readDB();
  const productId = Number(req.params.productId);

  const product = db.products.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const totalRevenue = db.orders
    .filter(o => o.productId === productId && o.status !== "cancelled")
    .reduce((sum, o) => sum + o.quantity * product.price, 0);

  res.status(200).json({ productId, totalRevenue });
});

router.get("/alltotalrevenue", (req, res) => {
  const db = readDB();

  const totalRevenue = db.orders
    .filter(o => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.totalAmount, 0);

  res.status(200).json({ totalRevenue });
});

module.exports = router;
