import express from "express";
import upload from "../middleware/upload.js";
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

const router = express.Router();

router.get("/", getAllProducts);
router.get("/:id", getProductById);

// Add upload middleware to POST route
router.post("/", upload.single("image"), createProduct);

// Add upload middleware to PUT route (optional)
router.put("/:id", upload.single("image"), updateProduct);

router.delete("/:id", deleteProduct);

export default router;
