const express = require("express");
const { readDB } = require("../utils/db");

const router = express.Router();

router.get("/", (req, res) => {
  const db = readDB();
  res.status(200).json({ products: db.products });
});

module.exports = router;
