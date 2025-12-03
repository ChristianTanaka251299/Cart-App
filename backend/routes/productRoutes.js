const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

router.get("/", getAllProducts);
router.get("/:id", getProductById);

// Add upload middleware to POST route
router.post("/", upload.single("image"), createProduct);

// Add upload middleware to PUT route (optional)
router.put("/:id", upload.single("image"), updateProduct);

router.delete("/:id", deleteProduct);

module.exports = router;
